### Description

Thrown when a user changes their setting for **Show Sexual and Violent Cinematics** in the **Accesibility** tab in the **Options** menu.

Parameters:

- `_UserID`: ID of the user in the current session.
- `_State`: 1 with the intent to hide sexual scenes, and 0 to show them.

### Further Information

When a dialog starts, if the user had the option to have safe romance scenes the flag `GLO_SafeRomance_Enabled_f46a2601-92d1-4b86-98b5-0dae4a290ff6` will be set on their character. If not it will be cleared.

### Full Definitions

`event SafeRomanceOptionChanged((INTEGER)_UserID, (INTEGER)_State)`

### See Also

- [GetSafeRomanceOption](../Queries/GetSafeRomanceOption.md)
- [UserGetSafeRomanceOption](../Queries/UserGetSafeRomanceOption.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SafeRomanceOptionChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SafeRomanceOptionChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=SafeRomanceOptionChanged)
