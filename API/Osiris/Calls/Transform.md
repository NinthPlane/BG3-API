### Description

Transforms `_Object` (character or item) into the template `_TargetTemplate` using `_ShapeshiftRules`. `_TargetTemplate` can be a root template, a global entity, or a local entity in the current level.

When you shapeshift, usually you don't need to apply all parameters of `_TargetTemplate`. For example if you are using disguise, you want to change only the appearance, but not the attributes or known spells. `_ShapeshiftRules` describe what exact properties of target template will be applied to a shapeshifting object.

- You can find the list of available shapeshift rules and what they affect in `UUID Object Editor -> Shapeshift -> Rulebook`.

Transforming an object more than once is supported. If [RemoveTransforms](RemoveTransforms.md) is called it removes all transforms from the object.

### Full Definitions

`call Transform((GUIDSTRING)_Object, (GUIDSTRING)_TargetTemplate, (SHAPESHIFTRULE)_ShapeshiftRules)`

### Example(s)

```
IF
FlagSet(_State_NightsongFreed, _, _)
THEN
PROC_Foop(_Nightsong);
Transform(_Nightsong, _Humans_Female_Strong_NightSong, (SHAPESHIFTRULE)_Disguise);
RealtimeObjectTimerLaunch(_Nightsong, "NightsongTransformed_EquipWeapon", 2520);
```

### See Also

- [RemoveTransforms](RemoveTransforms.md)
- [ShapeshiftChanged](../Events/ShapeshiftChanged.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Transform)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Transform)
- [Source](https://docs.baldursgate3.game/index.php?title=Transform)
