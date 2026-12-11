### Description

Makes `_Character` sit on the ground.

Parameters:

- `_Character`: The character prompted to sit
  - Only entities of type `CHARACTER` make sense for this parameter, even if it technically accepts all `GUIDSTRING`

### Further Information

This call is not normally used to make characters sit on the ground as this is part of a character’s behavior and done in Anubis.

### Full Definitions

`call SitOnGround((GUIDSTRING)_Entity)`

### See Also

- [ReposeAdded](../Events/ReposeAdded.md)
- [ReposeRemoved](../Events/ReposeRemoved.md)
- [EndRepose](EndRepose.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SitOnGround)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SitOnGround)
- [Source](https://docs.baldursgate3.game/index.php?title=SitOnGround)
