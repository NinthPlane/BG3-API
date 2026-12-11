### Description

Enable or disable whether a particular entity can be pickpocketed.

### Further Information

- The default state is what is set using the `Can Be Pickpocketed` property in the editor side bar
- Disabling it means that the entity will never show up in the pickpocket UI.

### Full Definitions

`call SetCanBePickpocketed((GUIDSTRING)_Entity, (INTEGER)_Bool)`

### Example(s)

```
// Disable pickpocketing of the gauntlet
SetCanBePickpocketed(_Gauntlet, 0);
```

### See Also

- [ResetCanBePickpocketed](ResetCanBePickpocketed.md)
- [CanBePickpocketed](../Queries/CanBePickpocketed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetCanBePickpocketed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetCanBePickpocketed)
- [Source](https://docs.baldursgate3.game/index.php?title=SetCanBePickpocketed)
