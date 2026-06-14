# nff CLI Development TODO List

A highly opinionated project scaffolding CLI for creating new projects with predefined structures and configurations.

## Phase 1: Core Infrastructure

### Command Framework

- [ ] Expand CLI command structure beyond basic help/version
- [ ] Create main `create` command for scaffolding new projects
- [ ] Implement error handling and user-friendly error messages
- [ ] Add JSON output option for automation/programmatic use

### Project Configuration

- [ ] Define project templates/presets (opinionated defaults)
- [ ] Create template structure:
  - `src/` with initial boilerplate
  - `tests/` with test setup
  - `config/` for configuration files
  - `docs/` for documentation template
- [ ] Support for template customization via flags/options
- [ ] Create `.nffrc` or similar config file format

## Phase 2: Project Creation Flow

### Interactive Prompts

- [ ] Ask for project name (with validation)
- [ ] Choose project type/template
- [ ] Select package manager (npm/yarn/pnpm)
- [ ] Ask about git initialization
- [ ] Ask about dependency installation
- [ ] Confirmation summary before creation

### File Generation

- [ ] Copy template files to target directory
- [ ] Create directory structure
- [ ] Generate `package.json` with opinionated defaults
- [ ] Generate `tsconfig.json` (if applicable)
- [ ] Generate build/lint configuration files
- [ ] Create `.gitignore`, `.editorconfig`
- [ ] Generate README.md with project info

### Project Setup

- [ ] Initialize git repository (optional)
- [ ] Install dependencies (npm/yarn/pnpm)
- [ ] Run initial build/compilation if needed
- [ ] Generate any required build artifacts

## Phase 3: Templates & Presets

### Built-in Templates

- [ ] Create template system architecture
- [ ] Implement at least 3-5 opinionated templates:
  - [ ] TypeScript CLI tool template
  - [ ] Node.js library template
  - [ ] Web application template
  - [ ] Full-stack template
  - [ ] Minimal template
- [ ] Allow custom template paths (local/remote)
- [ ] Template metadata (description, dependencies, features)

### Template Features

- [ ] Conditional file inclusion based on options
- [ ] Template variable replacement (`{{projectName}}`, `{{description}}`)
- [ ] Support for different JavaScript/TypeScript configurations
- [ ] Include sensible defaults for testing setup (Vitest, Jest, etc.)

## Phase 4: Advanced Features

### Project Management

- [ ] `add-on` command for adding features to existing projects
- [ ] Support for post-creation hooks/scripts
- [ ] Ability to upgrade scaffold to newer template versions

### Configuration & Customization

- [ ] Support for global `~/.nffrc` config file
- [ ] Local `.nffrc` config file in projects
- [ ] Environment variable support for CI/CD
- [ ] Preset/profile system for different project types

### Validation & Quality

- [ ] Validate package names (npm naming rules)
- [ ] Check for reserved keywords
- [ ] Warn about existing directories
- [ ] Validate template integrity
- [ ] Check Node.js version compatibility

## Phase 5: Developer Experience

### CLI Enhancements

- [ ] Non-interactive mode (for scripting)
- [ ] Dry-run mode (show what would be created)
- [ ] Verbose output option for debugging
- [ ] Progress indicators for long operations
- [ ] Colored output with formatted tables

### Telemetry (Optional)

- [ ] Anonymous usage tracking
- [ ] Track which templates are most popular
- [ ] Error/crash reporting
- [ ] Telemetry opt-in/opt-out commands

### Documentation

- [ ] CLI help text and usage examples
- [ ] Template documentation
- [ ] Contributing guide for custom templates
- [ ] Examples of common workflows

## Phase 6: Testing & Quality Assurance

### Unit Tests

- [ ] Test CLI argument parsing
- [ ] Test project name validation
- [ ] Test file generation logic
- [ ] Test template variable replacement
- [ ] Test package manager detection
- [ ] Test git initialization logic

### Integration Tests

- [ ] Test full project creation flow
- [ ] Test with different templates
- [ ] Test with different package managers
- [ ] Test error scenarios
- [ ] Test user input validation

### E2E Tests

- [ ] Test CLI commands end-to-end
- [ ] Verify generated projects can be built
- [ ] Verify generated projects pass linting
- [ ] Test on different Node.js versions

## Phase 7: Polish & Release

### Packaging

- [ ] Ensure correct bin entry in package.json
- [ ] Build distribution files
- [ ] Create release tag/version
- [ ] Publish to npm

### Documentation

- [ ] Write comprehensive README.md
- [ ] Document all CLI commands and options
- [ ] Create CONTRIBUTING.md
- [ ] Document template structure
- [ ] Add changelog

### Performance & Optimization

- [ ] Optimize template copying (large projects)
- [ ] Lazy-load dependencies if needed
- [ ] Cache remote templates
- [ ] Minimize installation time

## Implementation Notes

### Key Components to Build

1. **TemplateEngine**: Handles template loading, variable replacement, file copying
2. **ProjectCreator**: Orchestrates project creation flow
3. **PackageManager**: Detects and uses appropriate package manager
4. **GitHelper**: Handles git initialization and operations
5. **UIManager**: Handles prompts, progress, and formatted output
6. **ConfigManager**: Manages `.nffrc` and configuration
7. **Validator**: Validates inputs (project names, templates, paths, etc.)

### Architecture Decisions

- [ ] Decide on template storage (embedded vs. external)
- [ ] Choose configuration file format (JSON, YAML, TOML)
- [ ] Determine how templates are versioned
- [ ] Plan add-on/plugin system (if needed)
- [ ] Consider monorepo support

### Dependencies to Evaluate

- `commander` - CLI framework (already included)
- `@clack/prompts` - Interactive prompts (already included)
- `fs`, `path` - File system operations (Node.js built-ins)
- `child_process` - For running npm/yarn/pnpm (Node.js built-in)
- Consider: `chalk` for colored output
- Consider: `ora` or `cli-spinners` for loading indicators
- Consider: `zod` for schema validation
- Consider: `@inquirer/prompts` as alternative to @clack

### Future Enhancements

- Remote templates from URLs
- Template marketplace/registry
- IDE integration/extensions
- Watch mode for template development
- Diff tool for template upgrades
- Community template support
- Plugin system for extending functionality
