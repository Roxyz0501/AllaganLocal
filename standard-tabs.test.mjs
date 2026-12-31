import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('canonical trailing tabs remain last and ordered Settings, Commands, Information, Language, Support',async()=>{
 const source=await readFile(new URL('./StandardPluginTabs.cs',import.meta.url),'utf8');
 for(const name of ['StandardPluginTabs.cs','StandardPluginInfo.cs','StandardPluginCommands.cs']){
  const expected=await readFile(new URL('../templates/Dalamud/'+name,import.meta.url));
  assert.deepEqual(await readFile(new URL('./'+name,import.meta.url)),expected,name);
 }
 const method=source.slice(source.indexOf('public static void DrawStandardTrailingTabs('),source.indexOf('public static string? DrawLanguageSelector'));
 assert.deepEqual([...method.matchAll(/ImGui.BeginTabItem\(\$"([^"\n]*)"\)/g)].map(m=>m[1]),['{settingsLabel}###{settingsStableId}','{commandsLabel}###PluginCommandReference','{infoLabel}###DependencyInfo','{languageSettingsLabel}###LanguageSettings','{supportLabel}###Support']);
 const plugin=await readFile(new URL('./Plugin.cs',import.meta.url),'utf8');
 assert.equal((plugin.match(/StandardPluginTabs.DrawStandardTrailingTabs\(/g)||[]).length,1);
 assert(!plugin.includes('ImGui.BeginTabItem('),'all tabs must use canonical trailing group');
 assert.match(plugin,/DrawStandardTrailingTabs\(\s*T\("ui\.7"\),"settings",DrawSettings,\s*T\("language-tab"\),DrawLanguageSettings,\s*T\("ui\.12"\),DrawSupport,\s*infoLabel: StandardPluginInfo\.Title\(config\.Language!\), drawInfo: \(\) => info\.Draw\(pi, config\.Language!\),\s*commandsLabel: StandardPluginCommands\.Title\(config\.Language!\), drawCommands: \(\) => commandsTab\.Draw\(config\.Language!\)\);\s*ImGui.EndTabBar\(\)/);
 assert(!plugin.slice(plugin.indexOf('private void DrawSettings'),plugin.indexOf('private void DrawLanguageSettings')).includes('DrawLanguageSelector'));
});
test('history tab is a byte-identical canonical copy before trailing tabs',async()=>{assert.deepEqual(await readFile(new URL('./StandardHistoryFilesTab.cs',import.meta.url)),await readFile(new URL('../templates/Dalamud/StandardHistoryFilesTab.cs',import.meta.url)));const plugin=await readFile(new URL('./Plugin.cs',import.meta.url),'utf8');assert(plugin.indexOf('StandardHistoryFilesTab.Draw(')<plugin.indexOf('StandardPluginTabs.DrawStandardTrailingTabs('));});

test('the command reference, registered handler and bilingual listing all open settings',async()=>{
 const read=file=>readFile(new URL('./'+file,import.meta.url),'utf8');
 const plugin=await read('Plugin.cs'),reference=await read('CommandReference.cs');
 assert.match(reference,/const string Name = "\/allaganlocal"/);
 assert.match(reference,/PluginCommand Settings = new\(Name, new InfoText\(/);
 assert.match(plugin,/StandardPluginCommands commandsTab = new\(CommandReference.Settings\)/);
 assert.equal(plugin.match(/commands\.AddHandler\(/g).length,1);
 assert.match(plugin,/new CommandInfo\(\(_,_\)=>Open\(\)\).*commands\.AddHandler\(CommandReference\.Name,command\)/);
 assert.ok(plugin.includes('commands.RemoveHandler(CommandReference.Name)'));
 const strings=JSON.parse(await read('Localization.json'));
 assert.deepEqual([...reference.matchAll(/Help\("([^"]+)"\)/g)].map(m=>m[1]),['en','ja','de','fr','ko','zh-Hans','zh-Hant']);
 assert.ok(reference.includes('Localization.Text(code, "command-help")'));
 const {Punchline,Description}=JSON.parse(await read('AllaganLocalPlugin.json'));
 assert.match(Punchline,/^[^\n]+ \/ [A-Za-z][^\n]+$/);
 const paragraphs=Description.split('\n\n');
 assert.equal(paragraphs.length,2);
 for(const [index,code] of ['ja','en'].entries()){
  const lines=paragraphs[index].split('\n');
  const labels=index?['Features','How to use','Commands']:['できること','主な操作','主なコマンド'];
  assert.equal(lines.length,3);
  labels.forEach((label,i)=>assert.ok(lines[i].startsWith(label)));
  for(const key of ['ui.7','open'])assert.ok(lines[1].includes(strings[key][code]));
  assert.deepEqual(lines[2].match(/\/[a-z]+/g),['/allaganlocal']);
 }
});
