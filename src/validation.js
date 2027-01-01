function validateUsername(username) {
  if (typeof username !== "string") {
    return false;
  }

  if (username.trim().length < 3) {
    return false;
  }

  return true;
}

function validatePassword(password) {
  if (typeof password !== "string") {
    return false;
  }

  if (password.length < 8) {
    return false;
  }

  return true;
}

module.exports = { validateUsername, validatePassword };
