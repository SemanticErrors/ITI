export default class Handlers {
    constructor(linkedList, visualizer) {
        this.linkedList = linkedList;
        this.visualizer = visualizer;
        this.valueInput = document.getElementById('valueInput');
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('addFrontBtn').addEventListener('click', () => this.handleAddFront());
        document.getElementById('addBackBtn').addEventListener('click', () => this.handleAddBack());
        document.getElementById('popFrontBtn').addEventListener('click', () => this.handlePopFront());
        document.getElementById('popBackBtn').addEventListener('click', () => this.handlePopBack());
        document.getElementById('reverseBtn').addEventListener('click', () => this.handleReverse());
        
        this.valueInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                this.handleAddBack();
            }
        });
    }

    validateInput() {
        const value = parseInt(this.valueInput.value);
        
        if (isNaN(value)) {
            alert('Please enter a valid number!');
            return null;
        }
        
        return value;
    }

    clearInput() {
        this.valueInput.value = '';
    }

    updateDisplay() {
        this.visualizer.render(this.linkedList);
    }

    handleAddFront() {
        const value = this.validateInput();
        if (value === null) return;
        
        this.linkedList.addFront(value);
        this.clearInput();
        this.updateDisplay();
    }

    handleAddBack() {
        const value = this.validateInput();
        if (value === null) return;
        
        this.linkedList.addBack(value);
        this.clearInput();
        this.updateDisplay();
    }

    handlePopFront() {
        if (this.linkedList.isEmpty()) {
            alert('List is empty! Nothing to remove.');
            return;
        }
        
        const removedValue = this.linkedList.popFront();
        alert(`Removed value: ${removedValue}`);
        this.updateDisplay();
    }

    handlePopBack() {
        if (this.linkedList.isEmpty()) {
            alert('List is empty! Nothing to remove.');
            return;
        }
        
        const removedValue = this.linkedList.popBack();
        alert(`Removed value: ${removedValue}`);
        this.updateDisplay();
    }

    handleReverse() {
        if (this.linkedList.isEmpty()) {
            alert('List is empty! Nothing to reverse.');
            return;
        }
        
        this.linkedList.reverse();
        this.updateDisplay();
    }
}
