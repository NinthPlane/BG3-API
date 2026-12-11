### Description

Same as [IsReposed](IsReposed.md) but also checks for whether `_Character` is constrained on another entity.

### Full Definitions

`query IsReposedConstrained((GUIDSTRING)_Entity, [out](INTEGER)_Bool)`

### Example(s)

```
IF
FlagSet((FLAG)_TorturedAdventurer_State_Unlocked,_,_)
AND
IsReposedConstrained(_TorturedAdventurer,1)
THEN
EndRepose(_TorturedAdventurer);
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
- [IsReposed](IsReposed.md)
- [IsReposedSitting](IsReposedSitting.md)
- [IsReposedLying](IsReposedLying.md)
- [IsReposedStanding](IsReposedStanding.md)
- [TemplateCanSitOn](TemplateCanSitOn.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsReposedConstrained)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsReposedConstrained)
- [Source](https://docs.baldursgate3.game/index.php?title=IsReposedConstrained)
