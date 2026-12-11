### Description

`_Enables` camp for the party.

### Further Information

`_Enabled`

- 1: Camp travel is enabled for party.
- 0: Camp travel is disabled for party.

### Full Definitions

`call EnableSendToCamp((INTEGER)_Enabled)`

### Example(s)

```
IF
DB_Camp_Unlocked(1)
THEN
DB_Camp_Unlocked_Triggered(1);
EnableSendToCamp(1);
EnableCampWaypoint(1);
SetEndTheDayState(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EnableSendToCamp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EnableSendToCamp)
- [Source](https://docs.baldursgate3.game/index.php?title=EnableSendToCamp)
