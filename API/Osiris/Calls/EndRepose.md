### Description

Makes a character end their current repose.

- Reposing is an action where a character connects to a specific position, such as lying on a bed, sitting on a chair, or sitting on the ground and plays a default animation appropriate for the pose. The action aligns the character's position with an entity’s predefined socket if an entity is provided, or their current position if no object is specified.

Parameters:

- `_Character`: The character that should end repose
  - Only entities of type `CHARACTER` make sense for this call, even if it technically accepts all `GUIDSTRING`

### Full Definitions

`call EndRepose((GUIDSTRING)_Entity)`

### Example(s)

```
IF
StatusRemoved(_Hostage, "IRONTHRONE_TIEDTOTORTUREBED", _, _)
AND
DB_PrisonerGroup(_, (CHARACTER)_Hostage)
THEN
EndRepose(_Hostage);
```

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [SitOnGround](SitOnGround.md)
- [LieOnGround](LieOnGround.md)
- [SitOnEntity](SitOnEntity.md)
- [LieOnEntity](LieOnEntity.md)
- [StandOnEntity](StandOnEntity.md)
- [IsReposed](../Queries/IsReposed.md)
- [IsReposedSitting](../Queries/IsReposedSitting.md)
- [IsReposedLying](../Queries/IsReposedLying.md)
- [IsReposedStanding](../Queries/IsReposedStanding.md)
- [IsReposedConstrained](../Queries/IsReposedConstrained.md)
- [TemplateCanSitOn](../Queries/TemplateCanSitOn.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+EndRepose)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=EndRepose)
- [Source](https://docs.baldursgate3.game/index.php?title=EndRepose)
