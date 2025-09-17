async function index(req, res) {
  const user = { first_name: 'Oscar' };
  return res.render('index/index', { user });
}

module.exports = { index };

