using Roxyz0501.Dalamud.CommonUi;

namespace AllaganLocalPlugin;

internal static class CommandReference
{
    public const string Name = "/allaganlocal";

    // The command list and Dalamud help share the same seven translations.
    private static string Help(string code) => Localization.Text(code, "command-help");
    public static readonly PluginCommand Settings = new(Name, new InfoText(
        Help("en"), Help("ja"), Help("de"), Help("fr"), Help("ko"), Help("zh-Hans"), Help("zh-Hant")));
}
