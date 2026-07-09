"""
Face recognition utilities using face_recognition library
"""
import face_recognition
import cv2
import numpy as np
from typing import List, Tuple, Optional
import base64
from PIL import Image
import io
import json

def decode_base64_image(base64_string: str) -> np.ndarray:
    """
    Decode base64 image string to numpy array with preprocessing

    Args:
        base64_string: Base64 encoded image string

    Returns:
        numpy array of the image in RGB format
    """
    # Remove data URL prefix if present
    if ',' in base64_string:
        base64_string = base64_string.split(',')[1]

    # Decode base64 string
    img_data = base64.b64decode(base64_string)

    # Convert to PIL Image
    image = Image.open(io.BytesIO(img_data))

    # Convert to RGB if necessary
    if image.mode != 'RGB':
        image = image.convert('RGB')

    # Convert to numpy array
    img_array = np.array(image)

    # Enhance image quality for better recognition
    img_array = enhance_image(img_array)

    return img_array

def enhance_image(image: np.ndarray) -> np.ndarray:
    """
    Enhance image quality for better face recognition

    Args:
        image: Input image array

    Returns:
        Enhanced image array
    """
    # Convert to grayscale for histogram equalization
    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)

    # Apply histogram equalization to improve contrast
    equalized = cv2.equalizeHist(gray)

    # Convert back to RGB
    enhanced = cv2.cvtColor(equalized, cv2.COLOR_GRAY2RGB)

    # Apply bilateral filter to reduce noise while preserving edges
    enhanced = cv2.bilateralFilter(enhanced, 9, 75, 75)

    return enhanced

def encode_face(image: np.ndarray) -> Optional[List[float]]:
    """
    Encode a face from an image with multiple detection models

    Args:
        image: numpy array of the image

    Returns:
        Face encoding as a list of floats, or None if no face found
    """
    # Try HOG model first (faster)
    face_locations = face_recognition.face_locations(image, model="hog")

    # If HOG fails, try CNN model (more accurate but slower)
    if len(face_locations) == 0:
        face_locations = face_recognition.face_locations(image, model="cnn")

    if len(face_locations) == 0:
        return None

    # Get face encodings with higher number of jitters for better accuracy
    face_encodings = face_recognition.face_encodings(
        image,
        face_locations,
        num_jitters=10  # Increased from default 1 for better accuracy
    )

    if len(face_encodings) == 0:
        return None

    # Return the first face encoding as a list
    return face_encodings[0].tolist()

def compare_faces(known_encodings: List[str], unknown_encoding: str, tolerance: float = 0.55) -> Tuple[bool, Optional[int], Optional[float]]:
    """
    Compare an unknown face encoding with known face encodings

    Args:
        known_encodings: List of known face encodings (as JSON strings)
        unknown_encoding: Unknown face encoding (as JSON string)
        tolerance: Face distance tolerance (lower is stricter, default 0.55 for balanced matching)

    Returns:
        Tuple of (is_match, match_index, confidence)
    """
    if not known_encodings or not unknown_encoding:
        return False, None, None

    # Parse encodings from JSON strings
    known_face_encodings = [np.array(json.loads(enc)) for enc in known_encodings]
    unknown_face_encoding = np.array(json.loads(unknown_encoding))

    # Use both distance and comparison methods for better accuracy
    face_distances = face_recognition.face_distance(known_face_encodings, unknown_face_encoding)
    matches = face_recognition.compare_faces(known_face_encodings, unknown_face_encoding, tolerance=tolerance)

    # Find matches
    match_indices = [i for i, match in enumerate(matches) if match]

    if not match_indices:
        return False, None, None

    # Among matches, find the one with smallest distance
    best_match_index = min(match_indices, key=lambda i: face_distances[i])
    best_distance = float(face_distances[best_match_index])

    # Convert distance to confidence (0-1 scale, higher is better)
    confidence = 1 - best_distance

    return True, best_match_index, confidence

def detect_faces_in_frame(frame: np.ndarray) -> List[Tuple[int, int, int, int]]:
    """
    Detect faces in a video frame

    Args:
        frame: numpy array of the frame

    Returns:
        List of face locations as tuples (top, right, bottom, left)
    """
    # Resize frame for faster processing (optional)
    small_frame = cv2.resize(frame, (0, 0), fx=0.25, fy=0.25)

    # Convert BGR to RGB (OpenCV uses BGR)
    rgb_small_frame = cv2.cvtColor(small_frame, cv2.COLOR_BGR2RGB)

    # Detect faces
    face_locations = face_recognition.face_locations(rgb_small_frame)

    # Scale back up face locations
    face_locations = [(top * 4, right * 4, bottom * 4, left * 4)
                      for (top, right, bottom, left) in face_locations]

    return face_locations

def draw_face_box(frame: np.ndarray, face_location: Tuple[int, int, int, int],
                  name: str = "Unknown", color: Tuple[int, int, int] = (0, 255, 0)) -> np.ndarray:
    """
    Draw a box around a face and label it

    Args:
        frame: numpy array of the frame
        face_location: Face location as (top, right, bottom, left)
        name: Name to display
        color: Color of the box in BGR format

    Returns:
        Frame with face box drawn
    """
    top, right, bottom, left = face_location

    # Draw rectangle around the face
    cv2.rectangle(frame, (left, top), (right, bottom), color, 2)

    # Draw a label with the name below the face
    cv2.rectangle(frame, (left, bottom - 35), (right, bottom), color, cv2.FILLED)
    font = cv2.FONT_HERSHEY_DUPLEX
    cv2.putText(frame, name, (left + 6, bottom - 6), font, 0.8, (255, 255, 255), 1)

    return frame

def save_face_image(image: np.ndarray, file_path: str) -> bool:
    """
    Save a face image to disk

    Args:
        image: numpy array of the image
        file_path: Path to save the image

    Returns:
        True if successful, False otherwise
    """
    try:
        # Convert RGB to BGR for OpenCV
        bgr_image = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)
        cv2.imwrite(file_path, bgr_image)
        return True
    except Exception as e:
        print(f"Error saving image: {e}")
        return False
