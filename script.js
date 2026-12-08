// Show products that match the selected category.
function filterProducts(category, button) {
  var products = document.querySelectorAll('.product');
  for (var i = 0; i < products.length; i++) {
    if (category === 'all' || products[i].dataset.category === category) {
      products[i].style.display = '';
    } else {
      products[i].style.display = 'none';
    }
  }
  var buttons = document.querySelectorAll('.filters button');
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove('active');
  }
  button.classList.add('active');
}
// Display the chosen package before directing visitors to Instagram.
function selectReading(reading) {
  document.getElementById('selection').textContent = 'Selected reading: ' + reading + '. Mention this package in your Instagram message.';
  document.getElementById('contact').scrollIntoView();
}
