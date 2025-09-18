import React, { useState } from 'react';

const SchoolsPage = () => {
  const [selectedStream, setSelectedStream] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const schools = [
    {
      "name": "St. John's High School",
      "location": "Sector 26, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Sacred Heart Senior Secondary School",
      "location": "Sector 26, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Vivek High School",
      "location": "Sector 38, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Delhi Public School",
      "location": "Sector 40, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Carmel Convent School",
      "location": "Sector 9, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "St. Kabir Public School",
      "location": "Sector 26, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Govt. Model Senior Secondary School",
      "location": "Sector 16, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "government"
    },
    {
      "name": "Govt. Model Senior Secondary School",
      "location": "Sector 19, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "government"
    },
    {
      "name": "Govt. Model Senior Secondary School",
      "location": "Sector 33, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "government"
    },
    {
      "name": "Govt. Senior Secondary School",
      "location": "Sector 23, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "government"
    },
    {
      "name": "Saupin's School",
      "location": "Sector 32, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Ryan International School",
      "location": "Sector 49, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "St. Stephen's School",
      "location": "Sector 45, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    },
    {
      "name": "Strawberry Fields High School",
      "location": "Sector 26, Chandigarh",
      "streams_offered": ["science", "commerce", "arts"],
      "type": "private"
    }
  ];

  const filteredSchools = schools.filter(school => {
    const streamMatch = selectedStream === 'all' || school.streams_offered.includes(selectedStream);
    const typeMatch = selectedType === 'all' || school.type === selectedType;
    return streamMatch && typeMatch;
  });

  const getSchoolImage = (name) => {
    const images = [
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];
    return images[Math.floor(Math.random() * images.length)];
  };

  const getStreamColor = (stream) => {
    const colors = {
      science: 'bg-blue-100 text-blue-800',
      commerce: 'bg-green-100 text-green-800',
      arts: 'bg-purple-100 text-purple-800'
    };
    return colors[stream] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Schools</h1>
          <p className="text-lg text-gray-600">Find the perfect school that offers your preferred stream and educational approach.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Stream</label>
              <select 
                value={selectedStream}
                onChange={(e) => setSelectedStream(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
              >
                <option value="all">All Streams</option>
                <option value="science">Science</option>
                <option value="commerce">Commerce</option>
                <option value="arts">Arts</option>
              </select>
            </div>
            <div className="flex-1 min-w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">School Type</label>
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
            Schools Offering {selectedStream === 'all' ? 'All Streams' : selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1)}
          </h2>
          <p className="text-gray-600 mt-2">Found {filteredSchools.length} schools</p>
        </div>

        {/* School Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchools.map((school, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden">
              {/* School Image */}
              <img
                src={getSchoolImage(school.name)}
                alt={school.name}
                className="w-full h-48 object-cover"
              />
              
              {/* School Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{school.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ml-2 ${
                    school.type === 'government' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {school.type.charAt(0).toUpperCase() + school.type.slice(1)}
                  </span>
                </div>

                <p className="text-gray-600 flex items-center mb-4">
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">{school.location}</span>
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Streams Offered:</h4>
                  <div className="flex flex-wrap gap-2">
                    {school.streams_offered.map((stream, streamIndex) => (
                      <span 
                        key={streamIndex}
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStreamColor(stream)}`}
                      >
                        {stream.charAt(0).toUpperCase() + stream.slice(1)}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredSchools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No schools found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolsPage;