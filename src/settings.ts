import { type App, PluginSettingTab, Setting } from 'obsidian';
import type LeetCodianPlugin from './main';

/** The settings this plugin saves. */
export interface LeetCodianSettings {
	/** An example text setting. */
	mySetting: string;
}

/** The value of each setting until the user changes it. */
export const DEFAULT_SETTINGS: LeetCodianSettings = {
	mySetting: 'default',
};

const textSetting = {
	name: 'Settings #1',
	desc: "It's a secret",
};

/** The plugin's tab in the Obsidian settings window. */
export class LeetCodianSettingsTab extends PluginSettingTab {
	plugin: LeetCodianPlugin;

	constructor(app: App, plugin: LeetCodianPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions() {
		return [
			{
				...textSetting,
				render: (setting: Setting) => this.addTextControl(setting),
			},
		];
	}

	/** Renders the tab on Obsidian versions earlier than 1.13.0. */
	display(): void {
		const { containerEl } = this;

		containerEl.empty();
		const setting = new Setting(containerEl)
			.setName(textSetting.name)
			.setDesc(textSetting.desc);
		this.addTextControl(setting);
	}

	private addTextControl(setting: Setting): void {
		setting.addText((text) => {
			text
				.setPlaceholder('Enter your secret')
				.setValue(this.plugin.settings.mySetting)
				.onChange(async (value) => {
					this.plugin.settings.mySetting = value;
					await this.plugin.saveSettings();
				});
		});
	}
}
