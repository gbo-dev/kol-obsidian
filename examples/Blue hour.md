A question for winter photo walks in Stockholm: **when should I leave the house?**

> [!tip] On location
> Arrive ten minutes before sunset to catch the first lights along the quay.

## Work back from sunset

The ferry takes 12 minutes and the walk from the pier takes another eight. Keep the travel time separate so the same function works for [[Skeppsholmen]] and [[Monteliusvägen]].

```typescript
function leaveAt(sunset: Date, travelMinutes: number) {
  const setupMinutes = 10
  const leadTime = (travelMinutes + setupMinutes) * 60_000
  return new Date(sunset.getTime() - leadTime)
}
```

## Next walk

- [x] Check the winter ferry timetable
- [ ] Pack the 35 mm lens and a spare battery
- [ ] Compare the forecast with [[Field notes]]
