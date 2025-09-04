import { App, DropdownComponent, Editor, FileSystemAdapter, ItemView, MarkdownFileInfo, MarkdownRenderer, MarkdownView, Menu, MenuItem, Modal, Notice, Platform, Setting, TFile, TFolder, TextFileView, WorkspaceLeaf } from "obsidian";

import QuizshowPlugin from "main";
import { version } from "main";

export const VIEW_TYPE_QUIZSHOW = "quizshow-view";

export class QuizshowView extends ItemView {

    plugin: QuizshowPlugin;
    displayText: string;
    workspaceleaf: WorkspaceLeaf;

    constructor(leaf: WorkspaceLeaf, plugin: QuizshowPlugin) {
        super(leaf);

        this.navigation = true;
        this.workspaceleaf = leaf;
        this.plugin = plugin;

        this.displayText = version;

        this.register(
            this.containerEl.onWindowMigrated(() => {
                console.log("windowMigrated");
            })
        );
    }

    getViewType() {
        return VIEW_TYPE_QUIZSHOW;
    }

    getDisplayText() {
        return "Quizshow";
    }

    getIcon() {
        return "dice";
    }

    async onOpen() {
        const { contentEl } = this;
        contentEl.empty();

        const title = document.createElement("h2");
        title.textContent = "Quizshow";
        contentEl.appendChild(title);

        const description = document.createElement("p");
        description.textContent = "Welcome to the Quizshow!";
        contentEl.appendChild(description);

        console.log("QuizshowView onOpen:", this.plugin.quizshow);
        this.plugin.quizshow.display(contentEl, 0);
    }

    async onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}