import React, { useState } from 'react';

const CollegesPage = () => {
  const [selectedDegree, setSelectedDegree] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const colleges = [
    {
      "name": "Panjab University",
      "location": "Sector 14, Chandigarh",
      "degrees_offered": ["B.Tech", "B.Sc", "B.Com", "B.A.", "LL.B.", "M.A.", "M.Com", "M.Sc"],
      "type": "government"
    },
    {
      "name": "Punjab Engineering College (PEC)",
      "location": "Sector 12, Chandigarh",
      "degrees_offered": ["B.Tech", "M.Tech", "Ph.D"],
      "type": "government"
    },
    {
      "name": "Post Graduate Government College",
      "location": "Sector 11, Chandigarh",
      "degrees_offered": ["B.A.", "B.Sc", "B.Com", "M.A.", "M.Com", "M.Sc"],
      "type": "government"
    },
    {
      "name": "DAV College",
      "location": "Sector 10, Chandigarh",
      "degrees_offered": ["B.A.", "B.Com", "B.Sc", "BBA", "BCA", "M.A.", "M.Com", "M.Sc"],
      "type": "private"
    },
    {
      "name": "MCM DAV College for Women",
      "location": "Sector 36, Chandigarh",
      "degrees_offered": ["B.A.", "B.Com", "B.Sc", "BBA", "BCA", "M.A.", "M.Com", "M.Sc"],
      "type": "private"
    },
    {
      "name": "Chandigarh University",
      "location": "Gharuan, Mohali",
      "degrees_offered": ["B.Tech", "B.Sc", "B.Com", "B.A.", "BBA", "MBA", "MCA", "M.Tech"],
      "type": "private"
    },
    {
      "name": "Chitkara University",
      "location": "Rajpura, Patiala",
      "degrees_offered": ["B.Tech", "B.Sc", "B.A.", "BBA", "MBA", "M.Tech"],
      "type": "private"
    },
    {
      "name": "University Institute of Engineering and Technology (UIET)",
      "location": "Panjab University Campus, Chandigarh",
      "degrees_offered": ["B.E.", "M.E.", "Ph.D"],
      "type": "government"
    },
    {
      "name": "Government College of Education",
      "location": "Sector 20, Chandigarh",
      "degrees_offered": ["B.Ed", "M.Ed"],
      "type": "government"
    },
    {
      "name": "Post Graduate Government College for Girls",
      "location": "Sector 42, Chandigarh",
      "degrees_offered": ["B.A.", "B.Sc", "B.Com", "M.A.", "M.Sc"],
      "type": "government"
    },
    {
      "name": "Government College of Commerce & Business Administration",
      "location": "Sector 50, Chandigarh",
      "degrees_offered": ["B.Com", "BBA", "M.Com"],
      "type": "government"
    },
    {
      "name": "Chandigarh College of Architecture",
      "location": "Sector 12, Chandigarh",
      "degrees_offered": ["B.Arch", "M.Arch"],
      "type": "government"
    },
    {
      "name": "Dr. S.S. Bhatnagar University Institute of Chemical Engineering & Technology",
      "location": "Panjab University Campus, Chandigarh",
      "degrees_offered": ["B.E.", "M.E.", "Ph.D"],
      "type": "government"
    },
    {
      "name": "Rayat Bahra University",
      "location": "Mohali",
      "degrees_offered": ["B.Tech", "BBA", "MBA", "B.Sc"],
      "type": "private"
    }
  ];

  const degrees = [
    "B.Tech", "B.Sc", "B.Com", "B.A.", "LL.B.", "M.A.", "M.Com", "M.Sc",
    "M.Tech", "Ph.D", "BBA", "BCA", "MBA", "MCA", "B.E.", "M.E.",
    "B.Ed", "M.Ed", "B.Arch", "M.Arch"
  ];

  const filteredColleges = colleges.filter(college => {
    const degreeMatch = selectedDegree === 'all' || college.degrees_offered.includes(selectedDegree);
    const typeMatch = selectedType === 'all' || college.type === selectedType;
    return degreeMatch && typeMatch;
  });

  const getCollegeImage = (name) => {
    // Default placeholder images based on college type
    const images = [
      'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];
    return images[Math.floor(Math.random() * images.length)];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Colleges</h1>
          <p className="text-lg text-gray-600">Filter and find the perfect college for your desired stream and degree.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Degree</label>
              <select 
                value={selectedDegree}
                onChange={(e) => setSelectedDegree(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
              >
                <option value="all">All Degrees</option>
                {degrees.map(degree => (
                  <option key={degree} value={degree}>{degree}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">College Type</label>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
              >
                <option value="all">All Types</option>
                <option value="government">Government</option>
                <option value="private">Private</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Colleges Offering {selectedDegree === 'all' ? 'Various Degrees' : selectedDegree}
          </h2>
          <p className="text-gray-600 mt-2">Found {filteredColleges.length} colleges</p>
        </div>

        {/* College Cards */}
        <div className="space-y-6">
          {filteredColleges.map((college, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200">
              <div className="flex flex-col lg:flex-row">
                {/* College Image */}
                <div className="lg:w-1/3">
                  <img
                    src={getCollegeImage(college.name)}
                    alt={college.name}
                    className="w-full h-64 lg:h-full object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-t-none"
                  />
                </div>
                
                {/* College Info */}
                <div className="flex-1 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{college.name}</h3>
                      <p className="text-gray-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {college.location}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      college.type === 'government' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {college.type.charAt(0).toUpperCase() + college.type.slice(1)}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Degrees Offered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {college.degrees_offered.map((degree, degreeIndex) => (
                        <span 
                          key={degreeIndex}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {degree}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredColleges.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No colleges found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollegesPage;