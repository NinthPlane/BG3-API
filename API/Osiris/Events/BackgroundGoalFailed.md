### Description

Event fires when a background goal was attempted to be completed/rewarded, but failed for one of these reasons:

- The goal was already unlocked for the same background.
- Attempted to unlock a goal for a character with the wrong/no background.
- Goal doesn’t have an associated background defined.
- Goal GUID is invalid.
- Character is invalid.

### Full Definitions

`event BackgroundGoalFailed((CHARACTER)_Character, (GUIDSTRING)_Goal)`

### See Also

- [AddBackgroundGoal](../Calls/AddBackgroundGoal.md)
- [BackgroundGoalRewarded](BackgroundGoalRewarded.md)
- [GiveInspirationPoints](../Calls/GiveInspirationPoints.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+BackgroundGoalFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=BackgroundGoalFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=BackgroundGoalFailed)
