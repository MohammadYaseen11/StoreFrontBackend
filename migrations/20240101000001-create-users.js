exports.up = function (db, callback) {
  return db.createTable(
    "users",
    {
      id: {
        type: "int",
        primaryKey: true,
        autoIncrement: true,
      },
      username: {
        type: "string",
        length: 100,
        unique: true,
        notNull: true,
      },
      first_name: {
        type: "string",
        length: 100,
        notNull: true,
      },
      last_name: {
        type: "string",
        length: 100,
        notNull: true,
      },
      password_digest: {
        type: "string",
        length: 255,
        notNull: true,
      },
    },
    callback
  );
};

exports.down = function (db, callback) {
  return db.dropTable("users", callback);
};
