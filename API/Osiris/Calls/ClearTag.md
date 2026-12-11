### Description

Clear the tag `_Tag` from `_Source`. Only tags that were set from **Osiris** can be cleared this way.

### Further Information

- Tags that were set via the editor sidebar on a root template or on an object cannot be cleared (except by making use of a polymorph status: in that case, the root/sidebar tags will be replaced with those of the target root template; regular (Character)Transform calls do not affect them).
- Tags set from **Anubis** or dialogs can only be cleared from those same systems.

### Full Definitions

`call ClearTag((GUIDSTRING)_Target, (TAG)_Tag)`

### Example(s)

```
IF
EntityEvent(_Prodigy, "ProdigyLament_FightingShadows")
THEN
ClearTag(_Prodigy, (TAG)_ACT2_SHADOW_CURSE_IMMUNE);
```

### See Also

- [ClearDialogTag](ClearDialogTag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearTag)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearTag)
