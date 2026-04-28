# Contributing to Pokédex Lite

Thank you for your interest in contributing to Pokédex Lite! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test thoroughly
6. Commit with conventional commits (see below)
7. Push to your fork
8. Open a Pull Request

## 📝 Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
feat(pokemon-grid): add responsive Pokemon card grid with type badges
fix(search): resolve debounce timing issue in search bar
docs(readme): update installation instructions
refactor(api): simplify Pokemon data fetching logic
```

## 🎨 Code Style

- Use TypeScript strict mode
- No semicolons
- Use arrow functions
- Use early returns
- Prefer `const` over `let`
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code patterns

## 🧪 Testing

Before submitting a PR, ensure:

- [ ] The app builds without errors: `npm run build`
- [ ] No TypeScript errors: `npm run lint`
- [ ] All features work as expected
- [ ] Responsive design works on mobile, tablet, and desktop
- [ ] Accessibility features are maintained

## 📦 Pull Request Process

1. Update README.md if needed
2. Ensure your code follows the style guide
3. Test your changes thoroughly
4. Write a clear PR description
5. Link any related issues
6. Wait for review and address feedback

## 🐛 Bug Reports

When reporting bugs, include:

- Clear description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Browser and OS information

## 💡 Feature Requests

When requesting features:

- Explain the use case
- Describe the proposed solution
- Consider alternatives
- Discuss potential impact

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Thank You!

Your contributions make this project better for everyone!
