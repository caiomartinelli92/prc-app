# Contributing to PRC Joyful Track Mobile

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## 🚀 Quick Start

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/pcr-joyful-track-mobile.git
   cd pcr-joyful-track-mobile
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow the code style guidelines
   - Add comments for complex logic

4. **Test your changes**
   ```bash
   npm run lint
   npm run type-check
   npm run dev
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat(scope): description"
   ```

6. **Push and create a PR**
   ```bash
   git push origin feature/your-feature-name
   ```

## 📝 Commit Message Format

We follow the Conventional Commits specification:

```
type(scope): subject

[optional body]

[optional footer]
```

### Types
- `feat`: A new feature
- `fix`: A bug fix
- `refactor`: Code refactoring
- `style`: Code style changes (formatting)
- `docs`: Documentation changes
- `test`: Adding or updating tests
- `chore`: Build process, dependencies

### Examples
```
feat(auth): add fingerprint authentication
fix(history): correct date formatting for past dates
refactor(components): simplify button component
docs: update API integration guide
```

## 🎨 Code Style

### TypeScript
- Use `const` by default, `let` when necessary
- Explicit return types for functions
- Avoid `any` type, use generics or union types
- Keep functions small and focused

### React Native
- Functional components with hooks only
- Use `StyleSheet.create()` for all styles
- Place styles at the bottom of files
- Extract reusable components

### File Organization
```typescript
// 1. Imports
import { View, Text } from 'react-native';
import { useState } from 'react';

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
export default function MyComponent({ title }: Props) {
  // Logic
  return <View></View>;
}

// 4. Styles
const styles = StyleSheet.create({});
```

## ✅ Before Submitting a PR

- [ ] Code follows project style guidelines
- [ ] TypeScript has no errors (`npm run type-check`)
- [ ] Linting passes (`npm run lint`)
- [ ] Changes work on iOS and Android
- [ ] Commit messages follow convention
- [ ] Added/updated tests if applicable
- [ ] Updated documentation if needed

## 🔍 PR Review Process

1. Automated checks must pass (linting, types)
2. At least one review approval required
3. All conversations resolved
4. Branch up-to-date with main
5. Ready to merge!

## 📋 Areas for Contribution

### High Priority
- [ ] Complete offline mode functionality
- [ ] Add unit and E2E tests
- [ ] Implement biometric authentication
- [ ] Add push notifications

### Medium Priority
- [ ] Improve error handling
- [ ] Add dark mode support
- [ ] Implement refresh token logic
- [ ] Add analytics

### Lower Priority
- [ ] Performance optimizations
- [ ] Accessibility improvements
- [ ] Additional UI refinements
- [ ] Documentation enhancements

## 🐛 Reporting Issues

When reporting bugs, include:
- Device and OS version
- Expo/React Native version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots/videos if applicable

## ❓ Questions?

- Check existing issues and discussions
- Read the documentation
- Create a new discussion for questions

---

Thank you for contributing! 🎉
