import { useState, type FormEvent } from 'react'

type Interviewer = {
  id: number
  name: string
  title: string
  company: string
  experience: number
  rate: number
  image: string
  skills: string[]
}

function App() {
  const [skills, setSkills] = useState<string>('')
  const [experience, setExperience] = useState<string>('')
  const [results, setResults] = useState<Interviewer[]>([])

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault()

    const query = new URLSearchParams()
    if (skills) query.append('skills', skills)
    if (experience) query.append('experience', experience)

    const res = await fetch(`http://localhost:5000/api/interviewers?${query.toString()}`)
    const data: Interviewer[] = await res.json()
    setResults(data)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      {/* Hero Section */}
      <div className="w-full bg-[#7A88F6] text-white text-center py-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Interviewer</h1>
        <p className="text-lg md:text-xl">
          Connect with top tech professionals for mock interviews and career guidance
        </p>
      </div>

      {/* Search Form */}
      <div className="max-w-xl w-full bg-white rounded-2xl shadow p-6 mt-[-2rem] z-10 mb-10">
        <h2 className="text-xl font-semibold text-[#1875D2] mb-4">Refine Your Search</h2>
        <form className="space-y-4" onSubmit={handleSearch}>
          <div>
            <label className="block text-gray-600 mb-1">Skills (comma separated)</label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="e.g. React, Python"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Experience Level (years)</label>
            <input
              type="number"
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="e.g. 3"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1464C0] text-white py-2 rounded-md hover:bg-blue-800 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Results Section */}
      {results.length > 0 && (
        <div className="max-w-4xl w-full px-4 mb-10">
          <h3 className="text-2xl font-bold text-gray-700 mb-4 text-center">Matching Interviewers</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {results.map((int) => (
              <div key={int.id} className="bg-white rounded-xl shadow p-4 flex items-center space-x-4">
                <img src={int.image} alt={int.name} className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">{int.name}</h4>
                  <p className="text-gray-600 text-sm">{int.title} @ {int.company}</p>
                  <p className="text-sm mt-1">
                    <strong>Skills:</strong> {int.skills.join(', ')}
                  </p>
                  <p className="text-sm">
                    <strong>Experience:</strong> {int.experience} yrs
                  </p>
                  <p className="text-sm">
                    <strong>Rate:</strong> ${int.rate}/hr
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
