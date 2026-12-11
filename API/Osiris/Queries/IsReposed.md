### Description

Checks if `_Character` is currently reposed.

- Reposing is an action where a character connects to a specific position, such as lying on a bed, sitting on a chair, or sitting on the ground and plays a default animation appropriate for the pose. The action aligns the character's position with an entity’s predefined socket if an entity is provided, or their current position if no object is specified.

Parameters:

- `_Character` : The character that is being queried for reposing
  - Only entities of type `CHARACTER` make sense for this call, even if it technically accepts all `GUIDSTRING`
- `_Bool`: Returned by the query - `1` for true, `0` for false

### Full Definitions

`query IsReposed((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_Circus_StartCombat()
AND
IsReposed(_Circus_DressingRoomSleeper, 1)
THEN
EndRepose(_Circus_DressingRoomSleeper);
```

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [EndRepose](../Calls/EndRepose.md)
- [SitOnGround](../Calls/SitOnGround.md)
- [LieOnGround](../Calls/LieOnGround.md)
- [SitOnEntity](../Calls/SitOnEntity.md)
- [LieOnEntity](../Calls/LieOnEntity.md)
- [StandOnEntity](../Calls/StandOnEntity.md)
- [IsReposedSitting](IsReposedSitting.md)
- [IsReposedLying](IsReposedLying.md)
- [IsReposedStanding](IsReposedStanding.md)
- [IsReposedConstrained](IsReposedConstrained.md)
- [TemplateCanSitOn](TemplateCanSitOn.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsReposed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsReposed)
- [Source](https://docs.baldursgate3.game/index.php?title=IsReposed)
