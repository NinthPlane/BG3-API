### Description

Makes `_Character` immediately sit on the specified entity.

Parameters:

- `_Character`: The character prompted to sit
  - Only entities of type `CHARACTER` make sense for this parameter, even if it technically accepts all `GUIDSTRING`
- `_Entity`: The entity being sat on

### Further Information

This call is not normally used to make characters sit on the ground as this is part of a character’s behavior and done in Anubis. In Osiris sometimes we use [Use](Use.md) instead to force a character to interact with an item that can cause them to sit or lie on it.

### Full Definitions

`call SitOnEntity((GUIDSTRING)_Entity, (GUIDSTRING)_Entity)`

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [EndRepose](EndRepose.md)
- [SitOnGround](SitOnGround.md)
- [LieOnGround](LieOnGround.md)
- [LieOnEntity](LieOnEntity.md)
- [StandOnEntity](StandOnEntity.md)
- [IsReposed](../Queries/IsReposed.md)
- [IsReposedSitting](../Queries/IsReposedSitting.md)
- [IsReposedLying](../Queries/IsReposedLying.md)
- [IsReposedStanding](../Queries/IsReposedStanding.md)
- [IsReposedConstrained](../Queries/IsReposedConstrained.md)
- [TemplateCanSitOn](../Queries/TemplateCanSitOn.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SitOnEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SitOnEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=SitOnEntity)
