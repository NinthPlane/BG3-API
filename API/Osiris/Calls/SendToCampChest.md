### Description

Sends an `_Entity` to the camp chest of the `_Player`

### Full Definitions

`call SendToCampChest((GUIDSTRING)_Entity, (CHARACTER)_Player)`

### Example(s)

```
PROC
PROC_DLC_GiveReward((GUIDSTRING)_Reward,(CHARACTER)_Player,1)
THEN
DB_DLC_TrackCampReward(_Reward,_Player);
SendToCampChest(_Reward,_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SendToCampChest)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SendToCampChest)
- [Source](https://docs.baldursgate3.game/index.php?title=SendToCampChest)
