# Setup Troubleshooting Guide

This guide helps you resolve common issues when setting up the Cells Goals Lab project.

## NVM Installation Issues

### Issue: `.nvm` directory not created after running the install script

**Symptoms:**
- Running `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash` completes but `~/.nvm` doesn't exist
- `nvm` command not found after installation

**Solutions:**

#### 1. Check for installation errors
The NVM install script may have encountered errors. Run it again and check the output carefully:
```sh
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

Look for any error messages in the output.

#### 2. Verify curl is working
Ensure curl can download the script:
```sh
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh
```
If this doesn't display the installation script, check your internet connection or proxy settings.

#### 3. Use wget instead of curl
If curl is having issues, try wget:
```sh
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

#### 4. Manual installation
If automated installation fails:

```sh
# Clone the NVM repository
cd ~
git clone https://github.com/nvm-sh/nvm.git .nvm

# Checkout the latest stable version
cd ~/.nvm
git checkout v0.40.3

# Activate NVM
. ~/.nvm/nvm.sh
```

#### 5. Update your shell configuration
After installation, add these lines to your shell configuration file:

**For Bash** (`~/.bashrc` or `~/.bash_profile`):
```sh
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

**For Zsh** (`~/.zshrc`):
```sh
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

**For Fish** (`~/.config/fish/config.fish`):
```sh
set -gx NVM_DIR $HOME/.nvm
```

#### 6. Restart your terminal
After installation and configuration:
1. Close your current terminal window
2. Open a new terminal window
3. Verify NVM is installed: `nvm --version`

### Issue: Permission denied during installation

**Solution:**
```sh
# Ensure your home directory has proper permissions
chmod u+w $HOME

# Run the installation again
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

### Issue: `nvm` command not found after installation

**Solutions:**

1. **Source your shell configuration:**
   ```sh
   source ~/.bashrc  # or source ~/.zshrc for zsh
   ```

2. **Verify NVM_DIR is set:**
   ```sh
   echo $NVM_DIR  # Should output: /home/username/.nvm
   ```

3. **Manually source NVM:**
   ```sh
   export NVM_DIR="$HOME/.nvm"
   [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
   ```

4. **Check if nvm.sh exists:**
   ```sh
   ls -la ~/.nvm/nvm.sh
   ```
   If it doesn't exist, NVM wasn't installed properly - try manual installation.

## Node.js Installation Issues

### Issue: Cannot install Node.js version

**Solution:**
```sh
# Clear NVM cache
nvm cache clear

# Try installing again
nvm install 20.19.5
```

### Issue: Wrong Node.js version active

**Solution:**
```sh
# Use the version specified in .nvmrc
nvm use

# Or specify the version explicitly
nvm use 20.19.5

# Set it as default
nvm alias default 20.19.5
```

## Project Dependencies Issues

### Issue: npm install fails

**Solutions:**

1. **Clear npm cache:**
   ```sh
   npm cache clean --force
   ```

2. **Delete node_modules and package-lock.json:**
   ```sh
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Check npm registry:**
   ```sh
   npm config get registry
   # Should be: https://registry.npmjs.org/
   ```

### Issue: Permission errors during npm install

**Solution:**
```sh
# Fix npm permissions (Unix/macOS)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'

# Add to your shell configuration:
# export PATH=~/.npm-global/bin:$PATH

# Reinstall
npm install
```

## Using the Automated Setup Script

If manual setup is too complex, use our automated setup script:

```sh
# Make it executable (if not already)
chmod +x setup.sh

# Run the setup
./setup.sh
```

The script will handle:
- NVM installation
- Node.js installation
- Project dependencies installation
- Environment verification

## Still Having Issues?

1. Check the [NVM GitHub repository](https://github.com/nvm-sh/nvm) for more troubleshooting tips
2. Verify your system meets the requirements:
   - Git installed
   - curl or wget installed
   - Unix-like environment (Linux, macOS, WSL on Windows)
3. Review the [Cells Platform documentation](https://platform.bbva.com/en-us/developers/engines/cells/documentation/getting-started/what-is-cells)

## Quick Commands Reference

```sh
# Check NVM version
nvm --version

# List installed Node versions
nvm list

# Install a specific Node version
nvm install 20.19.5

# Use a specific Node version
nvm use 20.19.5

# Set default Node version
nvm alias default 20.19.5

# Check current Node version
node --version

# Check npm version
npm --version

# Start the development server
npm start
```
