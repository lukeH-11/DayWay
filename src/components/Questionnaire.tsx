import { useState, FormEvent } from 'react'
import { UserPreferences } from '../types'
import './Questionnaire.css'

interface QuestionnaireProps {
  onSubmit: (preferences: UserPreferences) => void
}

function Questionnaire({ onSubmit }: QuestionnaireProps) {
  const [mood, setMood] = useState<string>('relaxed')
  const [budget, setBudget] = useState<number>(50)
  const [maxDistance, setMaxDistance] = useState<number>(10)
  const [duration, setDuration] = useState<number>(2)
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [locationError, setLocationError] = useState<string>('')

  const requestLocation = () => {
    setLocationStatus('loading')
    setLocationError('')

    if (!navigator.geolocation) {
      setLocationStatus('error')
      setLocationError('Geolocation is not supported by your browser')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        setLocationStatus('success')
      },
      (error) => {
        setLocationStatus('error')
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location permission denied. Please enable location access.')
            break
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information unavailable.')
            break
          case error.TIMEOUT:
            setLocationError('Location request timed out.')
            break
          default:
            setLocationError('An unknown error occurred.')
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const preferences: UserPreferences = {
      mood,
      budget,
      maxDistance,
      duration,
      location: location || undefined,
    }

    onSubmit(preferences)
  }

  return (
    <div className="questionnaire">
      <h2>Tell us about your ideal day</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="mood">How are you feeling today?</label>
          <select
            id="mood"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            required
          >
            <option value="relaxed">Relaxed - I want to take it easy</option>
            <option value="energetic">Energetic - I'm ready to be active</option>
            <option value="social">Social - I want to connect with others</option>
            <option value="creative">Creative - I'm feeling artistic</option>
            <option value="adventurous">Adventurous - I want excitement</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="budget">
            How much do you want to spend? ${budget}
          </label>
          <input
            type="range"
            id="budget"
            min="0"
            max="200"
            step="5"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="slider"
          />
          <div className="range-labels">
            <span>$0</span>
            <span>$200</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="distance">
            How far are you willing to drive? {maxDistance} miles
          </label>
          <input
            type="range"
            id="distance"
            min="1"
            max="50"
            step="1"
            value={maxDistance}
            onChange={(e) => setMaxDistance(Number(e.target.value))}
            className="slider"
          />
          <div className="range-labels">
            <span>1 mi</span>
            <span>50 mi</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="duration">
            How long do you want your day to be? {duration} hours
          </label>
          <input
            type="range"
            id="duration"
            min="0.5"
            max="8"
            step="0.5"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="slider"
          />
          <div className="range-labels">
            <span>30 min</span>
            <span>8 hrs</span>
          </div>
        </div>

        <div className="form-group location-group">
          <label>Location Access</label>
          <p className="help-text">
            We need your location to find activities near you
          </p>

          {locationStatus === 'idle' && (
            <button
              type="button"
              onClick={requestLocation}
              className="location-button"
            >
              Enable Location
            </button>
          )}

          {locationStatus === 'loading' && (
            <div className="location-status loading">
              <span className="spinner"></span>
              Getting your location...
            </div>
          )}

          {locationStatus === 'success' && location && (
            <div className="location-status success">
              ✓ Location enabled ({location.latitude.toFixed(4)}, {location.longitude.toFixed(4)})
            </div>
          )}

          {locationStatus === 'error' && (
            <div className="location-status error">
              ✗ {locationError}
              <button
                type="button"
                onClick={requestLocation}
                className="retry-button"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        <button type="submit" className="submit-button">
          Find My Perfect Day
        </button>
      </form>
    </div>
  )
}

export default Questionnaire
