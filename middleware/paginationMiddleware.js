const paginatedResult = (model) => {
  return async (req, res, next) => {
    const page = parseInt(req.query.page) || 1;  // Default to page 1
    const limit = parseInt(req.query.limit) || 10;  // Default to 10 items per page

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const results = {};

    try {
      // Get total count of documents in the collection
      const totalDocuments = await model.countDocuments().exec();

      // Set pagination details
      if (endIndex < totalDocuments) {
        results.next = {
          page: page + 1,
          limit: limit,
        };
      }

      if (startIndex > 0) {
        results.previous = {
          page: page - 1,
          limit: limit,
        };
      }

      // Fetch paginated results
      results.results = await model.find().limit(limit).skip(startIndex).exec();
      results.totalDocuments = totalDocuments; // Include total count of products

      res.paginatedResult = results;

      next();
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  };
};

module.exports = { paginatedResult };
