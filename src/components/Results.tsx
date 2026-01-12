import { UserPreferences, ActivitySuggestion } from '../types'
import './Results.css'

interface ResultsProps {
  preferences: UserPreferences
  suggestions: ActivitySuggestion[]
  onReset: () => void
}

function Results({ preferences, suggestions, onReset }: ResultsProps) {
  const getMoodEmoji = (mood: string) => {
    const emojis: Record<string, string> = {
      relaxed: '😌',
      energetic: '⚡',
      social: '👥',
      creative: '🎨',
      adventurous: '🚀',
    }
    return emojis[mood] || '😊'
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Relaxation: '#8b5cf6',
      Outdoor: '#10b981',
      Wellness: '#ec4899',
      Entertainment: '#f59e0b',
      Fitness: '#ef4444',
      Recreation: '#3b82f6',
      Dining: '#f97316',
      Culture: '#6366f1',
      Workshop: '#a855f7',
      Culinary: '#fb923c',
      Adventure: '#14b8a6',
    }
    return colors[category] || '#646cff'
  }

  return (
    <div className="results">
      <div className="results-header">
        <h2>Your Perfect Day Awaits!</h2>
        <div className="preferences-summary">
          <div className="summary-item">
            <span className="summary-label">Mood:</span>
            <span className="summary-value">
              {getMoodEmoji(preferences.mood)} {preferences.mood}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Budget:</span>
            <span className="summary-value">${preferences.budget}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Distance:</span>
            <span className="summary-value">{preferences.maxDistance} mi</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Duration:</span>
            <span className="summary-value">{preferences.duration} hrs</span>
          </div>
          {preferences.location && (
            <div className="summary-item">
              <span className="summary-label">Location:</span>
              <span className="summary-value">✓ Enabled</span>
            </div>
          )}
        </div>
      </div>

      <div className="suggestions">
        {suggestions.length > 0 ? (
          <>
            <h3>Recommended Activities</h3>
            <div className="suggestions-grid">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="suggestion-card">
                  <div
                    className="category-badge"
                    style={{ backgroundColor: getCategoryColor(suggestion.category) }}
                  >
                    {suggestion.category}
                  </div>
                  <h4>{suggestion.title}</h4>
                  <p className="description">{suggestion.description}</p>
                  <div className="suggestion-details">
                    <div className="detail-item">
                      <span className="detail-icon">💰</span>
                      <span>${suggestion.estimatedCost}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">⏱️</span>
                      <span>{suggestion.estimatedDuration} hrs</span>
                    </div>
                    {suggestion.distance !== undefined && (
                      <div className="detail-item">
                        <span className="detail-icon">📍</span>
                        <span>{suggestion.distance.toFixed(1)} mi</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="no-suggestions">
            <h3>No activities found</h3>
            <p>
              We couldn't find activities matching your preferences. Try adjusting
              your budget, distance, or duration.
            </p>
          </div>
        )}
      </div>

      <button onClick={onReset} className="reset-button">
        Plan Another Day
      </button>
    </div>
  )
}

export default Results
