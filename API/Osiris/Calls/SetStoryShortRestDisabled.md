### Description

Disables short rest for a specific character defined in the `_Character` parameter.

Parameters:

- `_Character` - The character for who the short rest will be blocked.
- `_Reason` - The notification that will be displayed for why it was disabled.

### Further Information

Factors that can block short rest;

- SetStoryShortRestDisabled
- Certain statuses
- Being in combat
- Being in FTB
- Dialog state

### Full Definitions

`call SetStoryShortRestDisabled((CHARACTER)_Character, (STRING)_Reason)`

### See Also

- [SetShortRestAvailable](SetShortRestAvailable.md)
- [SetStoryShortRestEnabled](SetStoryShortRestEnabled.md)
- [ShortRestProcessing](../Events/ShortRestProcessing.md)
- [ShortRested](../Events/ShortRested.md)
- [ShortRestCapable](../Events/ShortRestCapable.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetStoryShortRestDisabled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetStoryShortRestDisabled)
- [Source](https://docs.baldursgate3.game/index.php?title=SetStoryShortRestDisabled)
