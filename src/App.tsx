import { useState } from 'react'
import './App.css'
import Questionnaire from './components/Questionnaire'
import Results from './components/Results'
import { UserPreferences, ActivitySuggestion } from './types'

function App() {
  const [step, setStep] = useState<'questionnaire' | 'results'>('questionnaire')
  const [preferences, setPreferences] = useState<UserPreferences | null>(null)
  const [suggestions, setSuggestions] = useState<ActivitySuggestion[]>([])

  const handlePreferencesSubmit = (prefs: UserPreferences) => {
    setPreferences(prefs)
    const generated = generateSuggestions(prefs)
    setSuggestions(generated)
    setStep('results')
  }

  const handleReset = () => {
    setStep('questionnaire')
    setPreferences(null)
    setSuggestions([])
  }

  const generateSuggestions = (prefs: UserPreferences): ActivitySuggestion[] => {
    // Activity database based on mood and budget
    const activities = {
      relaxed: [
        { title: 'Coffee Shop Visit', description: 'Enjoy a peaceful coffee and read a book', category: 'Relaxation', estimatedCost: 15, estimatedDuration: 1.5 },
        { title: 'Park Walk', description: 'Take a leisurely stroll through a local park', category: 'Outdoor', estimatedCost: 0, estimatedDuration: 1 },
        { title: 'Spa Day', description: 'Pamper yourself with a massage and relaxation', category: 'Wellness', estimatedCost: 80, estimatedDuration: 2 },
        { title: 'Movie Theater', description: 'Watch the latest film in comfort', category: 'Entertainment', estimatedCost: 15, estimatedDuration: 2.5 },
      ],
      energetic: [
        { title: 'Rock Climbing Gym', description: 'Challenge yourself with indoor climbing', category: 'Fitness', estimatedCost: 25, estimatedDuration: 2 },
        { title: 'Trampoline Park', description: 'Jump around and have active fun', category: 'Recreation', estimatedCost: 20, estimatedDuration: 1.5 },
        { title: 'Hiking Trail', description: 'Explore nature on a scenic hiking path', category: 'Outdoor', estimatedCost: 0, estimatedDuration: 3 },
        { title: 'Dance Class', description: 'Learn new moves and get your heart pumping', category: 'Fitness', estimatedCost: 20, estimatedDuration: 1 },
      ],
      social: [
        { title: 'Restaurant Dining', description: 'Try a new restaurant with great reviews', category: 'Dining', estimatedCost: 50, estimatedDuration: 2 },
        { title: 'Mini Golf', description: 'Enjoy a fun round of miniature golf', category: 'Recreation', estimatedCost: 15, estimatedDuration: 1.5 },
        { title: 'Bowling Alley', description: 'Strike up some fun at the bowling alley', category: 'Recreation', estimatedCost: 25, estimatedDuration: 2 },
        { title: 'Escape Room', description: 'Solve puzzles together in an escape room', category: 'Entertainment', estimatedCost: 30, estimatedDuration: 1.5 },
      ],
      creative: [
        { title: 'Art Museum', description: 'Explore exhibits at a local art museum', category: 'Culture', estimatedCost: 20, estimatedDuration: 2 },
        { title: 'Pottery Class', description: 'Create your own ceramic masterpiece', category: 'Workshop', estimatedCost: 40, estimatedDuration: 2 },
        { title: 'Photography Walk', description: 'Capture the city through your lens', category: 'Outdoor', estimatedCost: 0, estimatedDuration: 2 },
        { title: 'Cooking Class', description: 'Learn to make a new cuisine', category: 'Culinary', estimatedCost: 60, estimatedDuration: 3 },
      ],
      adventurous: [
        { title: 'Go-Kart Racing', description: 'Race around the track at high speeds', category: 'Recreation', estimatedCost: 35, estimatedDuration: 1 },
        { title: 'Zip Lining', description: 'Soar through the air on a zip line course', category: 'Adventure', estimatedCost: 50, estimatedDuration: 2 },
        { title: 'Kayaking', description: 'Paddle through scenic waterways', category: 'Outdoor', estimatedCost: 30, estimatedDuration: 2.5 },
        { title: 'Arcade', description: 'Play classic and modern arcade games', category: 'Entertainment', estimatedCost: 25, estimatedDuration: 2 },
      ],
    }

    // Get activities for the selected mood
    const moodActivities = activities[prefs.mood as keyof typeof activities] || activities.relaxed

    // Filter by budget and duration
    const filtered = moodActivities.filter(activity =>
      activity.estimatedCost <= prefs.budget &&
      activity.estimatedDuration <= prefs.duration
    )

    // Add distance estimation (simulated - in a real app, would use actual location data)
    const withDistance = filtered.map(activity => ({
      ...activity,
      distance: Math.random() * prefs.maxDistance
    }))

    // Sort by best match (considering all factors)
    const sorted = withDistance.sort((a, b) => {
      const scoreA = (prefs.budget - a.estimatedCost) + (prefs.duration - a.estimatedDuration) * 10
      const scoreB = (prefs.budget - b.estimatedCost) + (prefs.duration - b.estimatedDuration) * 10
      return scoreB - scoreA
    })

    return sorted.slice(0, 5)
  }

  return (
    <div className="App">
      <header>
        <h1>DayWay</h1>
        <p className="tagline">Plan Your Perfect Day</p>
      </header>

      <main>
        {step === 'questionnaire' ? (
          <Questionnaire onSubmit={handlePreferencesSubmit} />
        ) : (
          <Results
            preferences={preferences!}
            suggestions={suggestions}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  )
}

export default App
