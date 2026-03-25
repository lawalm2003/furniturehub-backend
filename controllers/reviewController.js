const Product = require('../models/Product');

// @desc    Add a product review
// @route   POST /api/products/:productId/reviews
// @access  Private
const addReview = async (req, res) => {
  const { rating, comment } = req.body;

  try {
    // Fetch the product by its ID
    const product = await Product.findById(req.params.productId);

    if (product) {
      // Check if the user has already reviewed the product
      const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
      );

      if (alreadyReviewed) {
        return res.status(400).json({ message: 'Product already reviewed' });
      }

      // Construct the new review object
      const review = {
        user: req.user._id,
        rating: Number(rating),
        comment,
      };

      // Add the new review to the reviews array
      product.reviews.push(review);

      // Update the number of reviews and the average rating
      product.numReviews = product.reviews.length;
      product.rating =
        product.reviews.reduce((acc, item) => item.rating + acc, 0) /
        product.reviews.length;

      // Save the product with the new review
      await product.save();

      res.status(201).json({ message: 'Review added' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get reviews for a product
// @route   GET /api/products/:productId/reviews
// @access  Public
const getProductReviews = async (req, res) => {
  try {
    // Fetch the product by its ID and select only reviews
    const product = await Product.findById(req.params.productId).select('reviews');

    if (product) {
      res.json(product.reviews);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { addReview, getProductReviews };
