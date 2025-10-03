import LinkedList from "./LinkedList.js";
import Handler from "./Handler.js";

class Visualizer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(linkedList) {
        const listArray = linkedList.toArray();

        if (listArray.length === 0) {
            this.container.innerHTML = '<div class="empty-message">Empty list - Add some nodes to get started!</div>';
            return;
        }

        let html = '<div class="list-container">';
        
        listArray.forEach((data, index) => {
            html += `<div class="node">${data}</div>`;
            
            if (index < listArray.length - 1) {
                html += '<div class="arrow">→</div>';
            }
        });
        
        html += '<div class="arrow">→</div><div class="null-indicator">NULL</div>';
        html += '</div>';
        
        this.container.innerHTML = html;
    }
}

class App {
    constructor() {
        this.linkedList = new LinkedList();
        this.visualizer = new Visualizer('visualization');
        this.Handler = new Handler(this.linkedList, this.visualizer);
        this.init();
    }

    init() {
        this.visualizer.render(this.linkedList);
        console.log('Linked List Visualizer initialized successfully!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
