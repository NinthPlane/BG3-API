### Description

Changes the relation between two factions. Valid values for `_Relation` are:

- **0**: Enemy
- **50**: Neutral
- **51**: Persistent Neutral. This is the same as neutral, but additionally means that if an entity with `_SourceFaction` joins a combat in which they are hostile to a faction that is allied to `_TargetFaction`, they will not automatically become hostile to `_TargetFaction` as well in that combat. Be careful with this setup, as it can result in being in combat without enemies.
- **100**: Allied

### Further Information

A hostile relation does not force the participants to enter combat, unless they can see each other.

### Full Definitions

`call SetRelation((FACTION)_SourceFaction, (FACTION)_TargetFaction, (INTEGER)_Relation)`

### Example(s)

```
IF
InstanceDialogChanged(_,(DIALOGRESOURCE)_ShadowheartHasBox,(DIALOGRESOURCE)_ShadowHeart_Recruitment, _)
THEN
SetRelation((FACTION)_Origin_ShadowHeart, (FACTION)_GOB_FestivitiesKids, 51);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetRelation)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetRelation)
- [Source](https://docs.baldursgate3.game/index.php?title=SetRelation)
