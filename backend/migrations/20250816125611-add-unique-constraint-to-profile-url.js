"use strict";

// @type {import('sequelize-cli').Migration} 
module.exports = {
  async up(queryInterface, Sequelize) {
    
    await queryInterface.addConstraint("Profiles", {
      fields: ["url"],
      type: "unique",
      name: "unique_profile_url", 
    });
  },

  async down(queryInterface, Sequelize) {
   
    await queryInterface.removeConstraint("Profiles", "unique_profile_url");
  },
};
