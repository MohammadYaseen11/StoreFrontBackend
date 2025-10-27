exports.up = function (db, callback) {
  return db.createTable(
    "orders",
    {
      id: {
        type: "int",
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: "int",
        foreignKey: {
          name: "orders_user_id_fk",
          table: "users",
          rules: {
            onDelete: "CASCADE",
          },
          mapping: "id",
        },
      },
      status: {
        type: "string",
        length: 20,
        notNull: true,
      },
      created_at: {
        type: "timestamp",
        defaultValue: new String("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        type: "timestamp",
        defaultValue: new String("CURRENT_TIMESTAMP"),
      },
    },
    callback
  );
};

exports.down = function (db, callback) {
  return db.dropTable("orders", callback);
};
