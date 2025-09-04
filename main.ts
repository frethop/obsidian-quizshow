import { App, Editor, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting, TAbstractFile, TFile, TFolder } from 'obsidian';
import { QuizshowView, VIEW_TYPE_QUIZSHOW } from "./QuizshowView.ts";

import { Quizshow } from "./Quizshow";

// Remember to rename these classes and interfaces!

interface QuizshowPluginSettings {
	mySetting: string;
}

const DEFAULT_SETTINGS: QuizshowPluginSettings = {
	mySetting: 'default'
}

export const version = "Quizshow 0.0.1 (090225)";

export default class QuizshowPlugin extends Plugin {
	settings: QuizshowPluginSettings;

	quizshow: Quizshow;

	async onload() {
		console.log('loading plugin '+version);

		await this.loadSettings();

		this.registerView(
			VIEW_TYPE_QUIZSHOW,
			(leaf) => new QuizshowView(leaf, this)
		);	  

		// This creates an icon in the left ribbon.
		const ribbonIconEl = this.addRibbonIcon('dice', 'Sample Plugin', (evt: MouseEvent) => {
			// Called when the user clicks the icon.
			new Notice('This is a notice!');
		});
		// Perform additional things with the ribbon
		ribbonIconEl.addClass('my-plugin-ribbon-class');

		// This adds a status bar item to the bottom of the app. Does not work on mobile apps.
		const statusBarItemEl = this.addStatusBarItem();
		statusBarItemEl.setText('Status Bar Text');

		this.registerEvent(
			this.app.workspace.on("file-menu", (menu, file, source, view) => {
				if (!(file instanceof TFolder)) {
					menu.addItem((item) => {
						item
						.setTitle("Open as Quizshow")
						.setIcon("package-open")
						.onClick(async () => {
							this.openQuizshow(file)
						});
					});
					return;
				}
			})
		  );


		// This adds a settings tab so the user can configure various aspects of the plugin
		this.addSettingTab(new SampleSettingTab(this.app, this));

		// If the plugin hooks up any global DOM events (on parts of the app that doesn't belong to this plugin)
		// Using this function will automatically remove the event listener when this plugin is disabled.
		// this.registerDomEvent(document, 'click', (evt: MouseEvent) => {
		// 	console.log('click', evt);
		// });

		// When registering intervals, this function will automatically clear the interval when the plugin is disabled.
		this.registerInterval(window.setInterval(() => console.log('setInterval'), 5 * 60 * 1000));
	}

	async openQuizshow(file: TAbstractFile) {
		console.log("Opening Quizshow for file:", file);
		
		this.quizshow = new Quizshow(this);
		if (file.name !== 'undefined') {
			let data = await this.app.vault.read( file as TFile );
			this.quizshow.define(data);
		}

		this.app.workspace.detachLeavesOfType(VIEW_TYPE_QUIZSHOW);
	
		this.app.workspace.getLeaf().setViewState({
			type: VIEW_TYPE_QUIZSHOW,
			state: { file: file },
		});
		this.app.workspace.revealLeaf(
			this.app.workspace.getLeavesOfType(VIEW_TYPE_QUIZSHOW)[0]
		);
	}

	onunload() {

	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

class SampleSettingTab extends PluginSettingTab {
	plugin: QuizshowPlugin;

	constructor(app: App, plugin: QuizshowPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const {containerEl} = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Setting #1')
			.setDesc('It\'s a secret')
			.addText(text => text
				.setPlaceholder('Enter your secret')
				.setValue(this.plugin.settings.mySetting)
				.onChange(async (value) => {
					this.plugin.settings.mySetting = value;
					await this.plugin.saveSettings();
				}));
	}
}
