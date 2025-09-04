//--------------------------------------------------------------
// Quizshow class
// Definitions of both data and display
//
// Data format: JSON
//   { 
//          "name": string,
//          "rounds": [
//              {
    //          "categories": [
    //              { 
    //                  "name": string,
    //                  "round": number,
    //                  "position", number,
    //                  "answers": [
    //                      {
    //                          "position": number,
    //                          "text": string,
    //                      }, ...
    //                  ],
    //                  "questions": [
    //                      {
    //                          "position": number,
    //                          "text": string,
    //                      }, ...
    //                  ]
    //              }
    //            }
    //          ]
//          ]
//   }

import QuizshowPlugin from "main";

export class Quizshow {
    plugin: QuizshowPlugin;
    qsdata: any;

    constructor(plugin: QuizshowPlugin) {
        this.plugin = plugin;
    }

    define(data: string) {
        // Parse the JSON data
        this.qsdata = JSON.parse(data);
        console.log("Defining Quizshow with data:", this.qsdata);
    }

    display(element: HTMLElement, round: number) {

        console.log("Displaying Quizshow:", this.qsdata['name']);

        // Title 
        let titleDiv = element.createEl("div", { cls: "title-style"});
        let table = titleDiv.createEl("table", { cls: "title-table-style" });
        let tbody = table.createEl("tbody");
        let titlerow = tbody.createEl("tr");
        let titlecell = titlerow.createEl("td");
        titlecell.createEl("h1", { text: this.qsdata['name'] });
        element.appendChild(titleDiv);

        // Round data
        let roundDiv = element.createEl("div", { cls: "title-style"});
        let roundTable = roundDiv.createEl("table", { cls: "title-table-style" });
        let roundTbody = roundTable.createEl("tbody");
        let rtitlerow = roundTbody.createEl("tr");
        let longestcolumn = 0;
        for (let cat of this.qsdata['rounds'][round]['categories']) {
            let rtitlecell = rtitlerow.createEl("td");
            rtitlecell.createEl("h1", { text: cat['name'] });
        }   
        for (let cat of this.qsdata['rounds'][round]['categories']) {
            let rtitlecell = rtitlerow.createEl("td");
            rtitlecell.createEl("h1", { text: cat['name'] });
        }   
        
        element.appendChild(roundDiv);

    }

    numberOfRounds() {
        return this.qsdata['rounds'].length;
    }
}