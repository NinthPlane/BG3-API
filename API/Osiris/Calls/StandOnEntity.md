### Description

Same as [SitOnEntity](SitOnEntity.md) but makes the character immediately stand on an entity instead of sit.

### Further Information

This call is not normally used to make characters sit on the ground as this is part of a character’s behaviour and done in Anubis. In Osiris sometimes we use [Use](Use.md) instead to force a character to interact with an item that can cause them to stand on it.

### Full Definitions

`call StandOnEntity((GUIDSTRING)_Entity, (GUIDSTRING)_Entity)`

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [EndRepose](EndRepose.md)
- [SitOnGround](SitOnGround.md)
- [LieOnGround](LieOnGround.md)
- [SitOnEntity](SitOnEntity.md)
- [LieOnEntity](LieOnEntity.md)
- [IsReposed](../Queries/IsReposed.md)
- [IsReposedSitting](../Queries/IsReposedSitting.md)
- [IsReposedLying](../Queries/IsReposedLying.md)
- [IsReposedStanding](../Queries/IsReposedStanding.md)
- [IsReposedConstrained](../Queries/IsReposedConstrained.md)
- [TemplateCanSitOn](../Queries/TemplateCanSitOn.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StandOnEntity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StandOnEntity)
- [Source](https://docs.baldursgate3.game/index.php?title=StandOnEntity)
