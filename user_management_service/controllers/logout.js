// Logout user function (just sends a 200 response to confirm logout)
const logoutUser = (req, res) => {
  res.status(200).send(); // Logout confirmed by sending a status 200 response
};

// Exporting login and logout functions for use in other parts of the application
module.exports = logoutUser;
