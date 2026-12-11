### Description

Enable clicking on the character to start a dialog.

### Further Information

- Identical to [SetHasDialog](SetHasDialog.md).
- By default, you can only click on characters to start a dialog if a dialog has been assigned using the editor sidebar’s `Default Dialog` property. Using this call, you can enable this interaction mode for any characters
- If you assign a dialog using `DB_Dialogs`, this call is already used for all listed speakers of the dialog
- The click itself results in a [DialogStartRequested](../Events/DialogStartRequested.md) event, which is handled via the standard dialogue pipeline. If you wish to react to this event, override `QRY_SelectCustomDialog` or `QRY_SelectDialogStartRequested_AfterGenerics`. For now, you will have to look in story for how they are used.
- Regardless of whether this property is true or false, you can always explicitly start a dialog using the character from story with `QRY_StartDialog` or related queries/calls.

### Full Definitions

`call SetHasOsirisDialog((GUIDSTRING)_Speaker, (INTEGER)_HasOsirisDialog)`

### Example(s)

```
SetHasOsirisDialog(_Player_Laezel, 1);
```

### See Also

- [DialogStartRequested](../Events/DialogStartRequested.md)
- [GetHasOsirisDialog](../Queries/GetHasOsirisDialog.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetHasOsirisDialog)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetHasOsirisDialog)
- [Source](https://docs.baldursgate3.game/index.php?title=SetHasOsirisDialog)
