exports.up = function (db, callback) {
  return db.createTable(
    "products",
    {
      id: {
        type: "int",
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: "string",
        length: 100,
        notNull: true,
      },
      price: {
        type: "decimal",
        precision: 10,
        scale: 2,
        notNull: true,
      },
      category: {
        type: "string",
        length: 50,
      },
    },
    callback
  );
};

exports.down = function (db, callback) {
  return db.dropTable("products", callback);
};
