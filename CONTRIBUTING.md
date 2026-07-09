# Contributing to FaceAttend

First off, thank you for considering contributing to FaceAttend! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

- Be respectful and inclusive
- Welcome newcomers and beginners
- Accept constructive criticism
- Focus on what is best for the community

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if relevant**
- **Include your environment details** (OS, Browser, Python version, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List any similar projects or examples if applicable**

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:
- `good-first-issue` - Simple issues perfect for beginners
- `help-wanted` - Issues that need community help

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Write/update tests if applicable
5. Update documentation
6. Commit your changes (see commit guidelines below)
7. Push to your fork
8. Open a Pull Request

## 🛠️ Development Setup

### Prerequisites
- Python 3.8+
- Node.js 18+
- Git

### Setup Steps

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/yourusername/faceattend.git
   cd faceattend
   ```

2. **Set up the backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   ```

3. **Set up the frontend**
   ```bash
   cd frontend
   npm install
   ```

4. **Run the development servers**

   Terminal 1 (Backend):
   ```bash
   cd backend
   uvicorn app.main:app --reload
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

## 📝 Coding Standards

### Python (Backend)

- Follow **PEP 8** style guide
- Use type hints where applicable
- Write docstrings for functions and classes
- Keep functions small and focused
- Use meaningful variable names

**Example**:
```python
def calculate_face_distance(encoding1: np.ndarray, encoding2: np.ndarray) -> float:
    """
    Calculate the Euclidean distance between two face encodings.

    Args:
        encoding1: First face encoding
        encoding2: Second face encoding

    Returns:
        Distance as a float value
    """
    return np.linalg.norm(encoding1 - encoding2)
```

### TypeScript/JavaScript (Frontend)

- Use **TypeScript** for type safety
- Follow **Airbnb style guide** (enforced by ESLint)
- Use **functional components** with hooks
- Keep components small and reusable
- Use meaningful component and variable names

**Example**:
```typescript
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary' }) => {
  return (
    <button onClick={onClick} className={`btn btn-${variant}`}>
      {children}
    </button>
  );
};
```

### General Guidelines

- **DRY** (Don't Repeat Yourself)
- **KISS** (Keep It Simple, Stupid)
- **YAGNI** (You Aren't Gonna Need It)
- Write self-documenting code
- Comment complex logic
- Keep functions under 50 lines when possible

## 💬 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring without changing functionality
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Changes to build process or auxiliary tools

### Examples
```bash
feat(attendance): add CSV export functionality

- Implement CSV generation in backend
- Add export button in dashboard
- Include date filtering for exports

Closes #123
```

```bash
fix(camera): resolve camera permission error on Safari

The camera was not requesting permissions correctly on Safari.
Updated the WebRTC API call to be Safari-compatible.

Fixes #456
```

## 🔄 Pull Request Process

1. **Update documentation** - Ensure README and other docs are updated
2. **Add tests** - If applicable, add tests for new features
3. **Update CHANGELOG.md** - Add your changes under "Unreleased"
4. **Ensure all tests pass** - Run test suite before submitting
5. **Follow commit guidelines** - Use conventional commits
6. **Fill out PR template** - Provide a clear description

### PR Template

When opening a PR, include:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How has this been tested?

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests pass
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Linting

**Backend**:
```bash
cd backend
flake8 app/
black app/ --check
```

**Frontend**:
```bash
cd frontend
npm run lint
```

## 📁 Project Structure

```
faceattend/
├── backend/         # FastAPI backend
│   ├── app/         # Application code
│   ├── tests/       # Backend tests
│   └── ...
├── frontend/        # Next.js frontend
│   ├── app/         # Pages
│   ├── components/  # React components
│   ├── lib/         # Utilities
│   └── ...
└── docs/            # Documentation
```

## 🎨 Design Guidelines

### UI/UX
- Maintain the minimalist, clean design
- Use the existing color palette
- Ensure responsive design
- Add smooth animations with Framer Motion
- Provide clear user feedback

### API Design
- Follow RESTful conventions
- Use appropriate HTTP methods
- Return consistent error formats
- Include proper status codes
- Document all endpoints

## 📚 Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [face_recognition Library](https://github.com/ageitgey/face_recognition)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## ❓ Questions?

Feel free to:
- Open a GitHub issue
- Start a GitHub discussion
- Reach out to maintainers

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- CHANGELOG.md for significant contributions
- GitHub releases

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to FaceAttend! 🚀**
