
module.exports = (sequelize, DataTypes) => {
  const Profile = sequelize.define("Profile", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    about: {
      type: DataTypes.TEXT,   
      allowNull: true,
    },
    bioLine: {
      type: DataTypes.STRING, 
      allowNull: true,
    },
    followerCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    connectionCount: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
       unique: true,
    },
  });

  return Profile;
};
