exports.up = function (db, callback) {
  return db.createTable(
    "order_products",
    {
      id: {
        type: "int",
        primaryKey: true,
        autoIncrement: true,
      },
      order_id: {
        type: "int",
        foreignKey: {
          name: "order_products_order_id_fk",
          table: "orders",
          rules: {
            onDelete: "CASCADE",
          },
          mapping: "id",
        },
      },
      product_id: {
        type: "int",
        foreignKey: {
          name: "order_products_product_id_fk",
          table: "products",
          rules: {
            onDelete: "CASCADE",
          },
          mapping: "id",
        },
      },
      quantity: {
        type: "int",
        notNull: true,
      },
    },
    callback
  );
};

exports.down = function (db, callback) {
  return db.dropTable("order_products", callback);
};
