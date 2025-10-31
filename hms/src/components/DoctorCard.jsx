import React from "react";

const DoctorCard = ({ name, specialty, experience }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 w-64 text-center hover:shadow-lg transition">
      <img
        src="https://via.placeholder.com/100"
        alt={name}
        className="rounded-full mx-auto mb-3"
      />
      <h3 className="text-lg font-semibold text-blue-700">{name}</h3>
      <p className="text-gray-600">{specialty}</p>
      <p className="text-sm text-gray-500 mt-1">{experience} years experience</p>
      <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
        View Profile
      </button>
    </div>
  );
};

export default DoctorCard;
