### Description

When `_Character` stops reposing, the `ReposeRemoved` event is sent.

- Reposing is an action where a character connects to a specific position, such as lying on a bed, sitting on a chair, or sitting on the ground and plays a default animation appropriate for the pose. The action aligns the character's position with an entity’s predefined socket if an entity is provided, or their current position if no object is specified.

Parameters:

- `_Character` : The character that ended the repose
  - Only entities of type `CHARACTER` make sense for this call, even if it technically accepts all `GUIDSTRING`
- `_OnEntity`: The entity that was being reposed on (eg. bed). Sends `Null` if wasn’t reposing on an entity

### Full Definitions

`event ReposeRemoved((GUIDSTRING)_Entity, (GUIDSTRING)_OnEntity)`

### Example(s)

```
IF
ReposeRemoved(_Player_ShadowHeart, _GriefBench)
THEN
ClearFlag((FLAG)_ViconiaMapping_State_ShadowheartSitsOnBench);
```

### See Also

- [ReposeAdded](ReposeAdded.md)
- [EndRepose](../Calls/EndRepose.md)
- [SitOnGround](../Calls/SitOnGround.md)
- [LieOnGround](../Calls/LieOnGround.md)
- [SitOnEntity](../Calls/SitOnEntity.md)
- [LieOnEntity](../Calls/LieOnEntity.md)
- [StandOnEntity](../Calls/StandOnEntity.md)
- [IsReposed](../Queries/IsReposed.md)
- [IsReposedSitting](../Queries/IsReposedSitting.md)
- [IsReposedLying](../Queries/IsReposedLying.md)
- [IsReposedStanding](../Queries/IsReposedStanding.md)
- [IsReposedConstrained](../Queries/IsReposedConstrained.md)
- [TemplateCanSitOn](../Queries/TemplateCanSitOn.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ReposeRemoved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ReposeRemoved)
- [Source](https://docs.baldursgate3.game/index.php?title=ReposeRemoved)
