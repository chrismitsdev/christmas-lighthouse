import {describe, expect, it} from 'vitest'
import {isSeasonOver, SEASON_END} from './events'

/** A time on SEASON_END, Greek time in winter (UTC+2) */
const onLastDay = (time: string) => new Date(`${SEASON_END}T${time}+02:00`)

describe('isSeasonOver', () => {
  it('is false on the last day, up to midnight Greek time', () => {
    expect(isSeasonOver(onLastDay('23:59:00'))).toBe(false)
  })

  it('is true from midnight Greek time after the last day', () => {
    const midnight = new Date(onLastDay('00:00:00').getTime() + 864e5)
    expect(isSeasonOver(midnight)).toBe(true)
  })

  it('is false earlier in the season', () => {
    const weekBefore = new Date(onLastDay('12:00:00').getTime() - 7 * 864e5)
    expect(isSeasonOver(weekBefore)).toBe(false)
  })
})
