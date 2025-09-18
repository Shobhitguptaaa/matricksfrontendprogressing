import React, { useState } from 'react';

const CareersPage = () => {
  const [selectedStream, setSelectedStream] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const careers = [
    {
      "career_name": "Software Engineer",
      "stream": "science",
      "required_degree": "B.Tech",
      "description": "Designs, develops, and maintains software applications and systems.",
      "keywords": ["technology", "logical puzzles", "problem-solving", "coding", "AI"]
    },
    {
      "career_name": "Doctor (Physician)",
      "stream": "science",
      "required_degree": "M.B.B.S.",
      "description": "Diagnoses and treats illnesses, injuries, and other medical conditions.",
      "keywords": ["human body", "diseases", "biology", "research", "helping people"]
    },
    {
      "career_name": "Data Scientist",
      "stream": "science",
      "required_degree": "M.Sc",
      "description": "Analyzes complex data to extract insights and solve business problems.",
      "keywords": ["analytical", "data", "logical reasoning", "problem-solving", "technology"]
    },
    {
      "career_name": "Architect",
      "stream": "science",
      "required_degree": "B.Arch",
      "description": "Plans, designs, and oversees the construction of buildings and structures.",
      "keywords": ["design", "building things", "creative", "problem-solving"]
    },
    {
      "career_name": "Pharmacist",
      "stream": "science",
      "required_degree": "B.Pharm",
      "description": "Dispenses medications and provides drug information to patients.",
      "keywords": ["human body", "research", "medical", "systematic"]
    },
    {
      "career_name": "Chartered Accountant (CA)",
      "stream": "commerce",
      "required_degree": "B.Com",
      "description": "Manages financial audits, tax planning, and financial advisory services.",
      "keywords": ["numbers", "financial calculations", "detail-oriented", "data analysis", "managing resources"]
    },
    {
      "career_name": "Financial Analyst",
      "stream": "commerce",
      "required_degree": "BBA",
      "description": "Researches and analyzes financial information to help with investment decisions.",
      "keywords": ["numbers", "financial calculations", "data analysis", "economics", "investing"]
    },
    {
      "career_name": "Marketing Manager",
      "stream": "commerce",
      "required_degree": "BBA",
      "description": "Develops and implements marketing strategies.",
      "keywords": ["persuading people", "business", "communication", "consumer behavior", "creative"]
    },
    {
      "career_name": "Investment Banker",
      "stream": "commerce",
      "required_degree": "MBA",
      "description": "Advises on financial transactions like mergers and acquisitions.",
      "keywords": ["financial institutions", "investing", "negotiating", "economics", "business"]
    },
    {
      "career_name": "Human Resources Manager",
      "stream": "commerce",
      "required_degree": "BBA",
      "description": "Manages employee recruitment and workplace policies.",
      "keywords": ["people management", "organizing", "communication", "recruitment"]
    },
    {
      "career_name": "Journalist",
      "stream": "arts",
      "required_degree": "B.A. in Journalism",
      "description": "Researches, writes, and reports on news and current events.",
      "keywords": ["writing", "reading", "communication", "social issues", "storytelling"]
    },
    {
      "career_name": "Lawyer",
      "stream": "arts",
      "required_degree": "LL.B.",
      "description": "Advises clients on legal matters and represents them in court.",
      "keywords": ["debating", "critical analysis", "social justice", "communication", "public speaking"]
    },
    {
      "career_name": "Graphic Designer",
      "stream": "arts",
      "required_degree": "B.F.A.",
      "description": "Creates visual concepts to communicate ideas.",
      "keywords": ["drawing", "painting", "creative", "visual design"]
    },
    {
      "career_name": "Psychologist",
      "stream": "arts",
      "required_degree": "B.A. in Psychology",
      "description": "Studies mental processes and behavior to help individuals.",
      "keywords": ["helping people", "understanding emotions", "social studies", "communication"]
    },
    {
      "career_name": "Civil Servant",
      "stream": "arts",
      "required_degree": "B.A.",
      "description": "Works for government departments and agencies to manage public administration.",
      "keywords": ["history", "social issues", "government", "public service"]
    }
  ];

  const filteredCareers = careers.filter(career => {
    const streamMatch = selectedStream === 'all' || career.stream === selectedStream;
    const searchMatch = searchTerm === '' || 
      career.career_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    return streamMatch && searchMatch;
  });

  const getStreamColor = (stream) => {
    const colors = {
      science: 'bg-blue-100 text-blue-800 border-blue-200',
      commerce: 'bg-green-100 text-green-800 border-green-200',
      arts: 'bg-purple-100 text-purple-800 border-purple-200'
    };
    return colors[stream] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getCareerIcon = (careerName) => {
    const icons = {
      'Software Engineer': '💻',
      'Doctor (Physician)': '🩺',
      'Data Scientist': '📊',
      'Architect': '🏗️',
      'Pharmacist': '💊',
      'Chartered Accountant (CA)': '📋',
      'Financial Analyst': '📈',
      'Marketing Manager': '📢',
      'Investment Banker': '🏦',
      'Human Resources Manager': '👥',
      'Journalist': '📰',
      'Lawyer': '⚖️',
      'Graphic Designer': '🎨',
      'Psychologist': '🧠',
      'Civil Servant': '🏛️'
    };
    return icons[careerName] || '💼';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Career Guidance</h1>
          <p className="text-lg text-gray-600">Discover career paths that align with your interests and educational background.</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Careers</label>
              <input
                type="text"
                placeholder="Search by career name or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
              />
            </div>
            <div className="md:w-64">
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Stream</label>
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
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedStream === 'all' ? 'All Career Options' : `${selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1)} Stream Careers`}
          </h2>
          <p className="text-gray-600 mt-2">Found {filteredCareers.length} career options</p>
        </div>

        {/* Career Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-100 hover:border-blue-200">
              <div className="p-6">
                {/* Career Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <span className="text-3xl mr-3">{getCareerIcon(career.career_name)}</span>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{career.career_name}</h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getStreamColor(career.stream)} mt-1`}>
                        {career.stream.charAt(0).toUpperCase() + career.stream.slice(1)} Stream
                      </span>
                    </div>
                  </div>
                </div>

                {/* Required Degree */}
                <div className="mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                    </svg>
                    Required Degree: <span className="font-medium ml-1">{career.required_degree}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">{career.description}</p>

                {/* Keywords */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Interests</h4>
                  <div className="flex flex-wrap gap-1">
                    {career.keywords.slice(0, 4).map((keyword, keywordIndex) => (
                      <span 
                        key={keywordIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        {keyword}
                      </span>
                    ))}
                    {career.keywords.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs">
                        +{career.keywords.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 text-sm">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg mb-2">No careers found matching your criteria.</p>
            <p className="text-gray-400 text-sm">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareersPage;