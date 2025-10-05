# Contributing to MediCare

Thank you for your interest in contributing to MediCare! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for everyone. Please be respectful and constructive in all interactions.

### Expected Behavior

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what's best for the community
- Show empathy towards others

## How to Contribute

### Reporting Bugs

Before submitting a bug report:
1. Check the issue tracker to avoid duplicates
2. Collect relevant information (device, OS version, app version)
3. Provide steps to reproduce the issue

**Bug Report Template:**
```markdown
**Describe the bug**
A clear description of the bug

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What you expected to happen

**Screenshots**
If applicable, add screenshots

**Environment:**
- Device: [e.g. iPhone 12]
- OS: [e.g. iOS 15.0]
- App Version: [e.g. 1.0.0]

**Additional context**
Any other relevant information
```

### Suggesting Features

We welcome feature suggestions! Please:
1. Check if the feature has already been suggested
2. Clearly describe the feature and its benefits
3. Provide use cases and examples
4. Consider implementation complexity

**Feature Request Template:**
```markdown
**Feature Description**
Clear description of the feature

**Problem it Solves**
What problem does this feature address?

**Proposed Solution**
How should this feature work?

**Alternatives Considered**
Other approaches you've considered

**Additional Context**
Mockups, examples, etc.
```

### Pull Requests

#### Before Starting

1. **Discuss major changes** - Open an issue first for significant changes
2. **Check existing PRs** - Make sure someone isn't already working on it
3. **Fork the repository** - Work in your own fork

#### Development Process

1. **Clone and setup**
   ```bash
   git clone https://github.com/yourusername/medicare-app.git
   cd medicare-app
   npm install
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Write clear, self-documenting code
   - Add comments for complex logic
   - Update documentation as needed

4. **Test your changes**
   ```bash
   npm test
   npm run lint
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```
   
   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation changes
   - `style:` Code style changes
   - `refactor:` Code refactoring
   - `test:` Test additions/changes
   - `chore:` Maintenance tasks

6. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   
   Then create a Pull Request on GitHub

#### PR Guidelines

- **Clear title and description**
- **Reference related issues** (e.g., "Fixes #123")
- **Include screenshots** for UI changes
- **Update tests** if needed
- **Update documentation** if needed
- **Keep PRs focused** - One feature/fix per PR
- **Respond to feedback** promptly

**PR Template:**
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #(issue number)

## Testing
How has this been tested?

## Screenshots
If applicable

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings
- [ ] Tests added/updated
- [ ] All tests pass
```

## Development Guidelines

### Code Style

#### TypeScript
- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` type when possible
- Use meaningful variable names

#### React Native
- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use proper prop types

#### Naming Conventions
- **Components**: PascalCase (e.g., `MedicationCard`)
- **Functions**: camelCase (e.g., `calculateAdherence`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_TIMEOUT`)
- **Files**: PascalCase for components, camelCase for utilities

#### File Organization
```
src/
  components/     # Reusable UI components
  screens/        # Screen components
  services/       # Business logic, API calls
  store/          # State management
  types/          # TypeScript types
  utils/          # Helper functions
  theme/          # Styling and theming
```

### Best Practices

#### Security
- Never commit API keys or secrets
- Use environment variables for sensitive data
- Validate all user inputs
- Sanitize data before storage
- Follow HIPAA guidelines for health data

#### Performance
- Optimize images and assets
- Use lazy loading when appropriate
- Minimize re-renders
- Profile performance bottlenecks
- Keep bundle size small

#### Accessibility
- Use semantic labels
- Provide text alternatives
- Ensure sufficient color contrast
- Support screen readers
- Test with accessibility tools

#### Testing
- Write unit tests for utilities
- Test edge cases
- Mock external dependencies
- Maintain >80% code coverage
- Test on multiple devices

### Documentation

- **Code comments**: Explain why, not what
- **Function documentation**: Use JSDoc format
- **README updates**: Keep documentation current
- **API documentation**: Document all endpoints
- **Changelog**: Update CHANGELOG.md

### Commit Messages

Follow this format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

Example:
```
feat(medications): add drug interaction checking

Implement real-time drug interaction detection using RxNorm API.
Displays severity-based warnings with clear recommendations.

Closes #45
```

## Medical Accuracy

Since this is a health-related app:

1. **Verify medical information** with reliable sources
2. **Include disclaimers** for medical advice
3. **Cite sources** for medical claims
4. **Consult experts** for clinical features
5. **Test thoroughly** - bugs in health apps can be serious

## Review Process

1. **Automated checks** run on all PRs
2. **Code review** by maintainers
3. **Testing** on multiple devices
4. **Documentation review**
5. **Final approval** before merge

## Getting Help

- **Questions**: Open a discussion on GitHub
- **Bugs**: Check existing issues first
- **Chat**: Join our community Slack/Discord
- **Email**: developers@medicare.app

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Featured on our website (with permission)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to MediCare! Together, we can help people manage their medications better. 💊❤️
