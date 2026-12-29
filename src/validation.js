function validateUsername(username) {
  if (typeof username !== "string") {
    return false;
  }

  if (username.trim().length < 3) {
    return false;
  }

  return true;
}

module.exports = { validateUsername };
