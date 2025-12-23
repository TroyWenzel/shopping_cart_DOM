document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1: Get references to HTML elements
    // ============================================
    const shoppingList = document.getElementById('shopping-list');
    const addItemBtn = document.getElementById('add-btn');
    const newItemInput = document.getElementById('item-input');
    const clearCompletedBtn = document.getElementById('clear-completed');
    const clearAllBtn = document.getElementById('clear-all');
    const completedCountElement = document.getElementById('completed-count');
    const totalCountElement = document.getElementById('total-count');
    const remainingCountElement = document.getElementById('remaining-count');
    
    
    // ============================================
    // 2: Load saved data from localStorage
    // ============================================
    let items = JSON.parse(localStorage.getItem('shoppingList')) || [];
    
    
    // ============================================
    // 3: Start the app
    // ============================================
    renderShoppingList();
    updateSummary();
    
    
    // ============================================
    // 4: Event delegation for dynamic buttons
    // ============================================
    shoppingList.addEventListener('click', function(event) {
        const target = event.target;
        
        // Check if click was on a cart button
        if (target.classList.contains('cart-btn')) {
            const listItem = target.closest('.list-item');
            const itemId = parseInt(listItem.dataset.id);
            toggleCartStatus(itemId);
        }
        
        // Check if click was on a delete button
        if (target.classList.contains('delete-btn')) {
            const listItem = target.closest('.list-item');
            const itemId = parseInt(listItem.dataset.id);
            deleteItem(itemId);
        }
    });
    
    
    // ============================================
    // 5: Set up other event listeners
    // ============================================
    addItemBtn.addEventListener('click', addItem);
    
    newItemInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addItem();
        }
    });
    
    clearCompletedBtn.addEventListener('click', clearCompletedItems);
    clearAllBtn.addEventListener('click', clearAllItems);
    
    
    // ============================================
    // FUNCTION: Add a new item to the list
    // ============================================
    function addItem() {
        const itemText = newItemInput.value.trim();
        
        if (itemText === '') {
            alert('Please enter an item name');
            newItemInput.focus();
            return;
        }
        
        items.push({
            id: Date.now(),
            text: itemText,
            completed: false 
        });
        
        saveToLocalStorage();
        newItemInput.value = '';
        newItemInput.focus();
        renderShoppingList();
        updateSummary();
    }
    
    
    // ============================================
    // FUNCTION: Display all items on the screen
    // ============================================
    function renderShoppingList() {
        if (items.length === 0) {
            shoppingList.innerHTML = `
                <div class="empty-state">
                    <p>Your shopping list is empty</p>
                    <p>Add your first item above!</p>
                </div>
            `;
            return;
        }
        
        shoppingList.innerHTML = '';
        
        items.forEach(item => {
            const listItem = document.createElement('li');
            listItem.className = `list-item ${item.completed ? 'completed' : ''}`;
            listItem.dataset.id = item.id;
            
            listItem.innerHTML = `
                <span class="item-text">${escapeHtml(item.text)}</span>
                <div class="item-controls">
                    <button class="cart-btn button ${item.completed ? 'completed' : ''}">
                        ${item.completed ? 'Completed ✓' : 'Mark Complete'}
                    </button>
                    <button class="delete-btn button">Delete</button>
                </div>
            `;
            
            shoppingList.appendChild(listItem);
        });
    }
    
    
    // ============================================
    // FUNCTION: Toggle item completion status
    // ============================================
    function toggleCartStatus(itemId) {
        const itemIndex = items.findIndex(item => item.id === itemId);
        
        if (itemIndex !== -1) {
            items[itemIndex].completed = !items[itemIndex].completed;
            saveToLocalStorage();
            renderShoppingList();
            updateSummary();
        }
    }
    
    
    // ============================================
    // FUNCTION: Delete an item permanently
    // ============================================
    function deleteItem(itemId) {
        if (!confirm('Are you sure you want to delete this item?')) {
            return;
        }
        
        items = items.filter(item => item.id !== itemId);
        saveToLocalStorage();
        renderShoppingList();
        updateSummary();
    }
    
    
    // ============================================
    // FUNCTION: Clear all completed items
    // ============================================
    function clearCompletedItems() {
        if (!confirm('Are you sure you want to clear all completed items?')) {
            return;
        }
        
        // Remove only completed items
        items = items.filter(item => !item.completed);
        
        saveToLocalStorage();
        renderShoppingList();
        updateSummary();
    }
    
    
    // ============================================
    // FUNCTION: Clear ALL items
    // ============================================
    function clearAllItems() {
        if (!confirm('Are you sure you want to delete all items?')) {
            return;
        }
        
        items = [];
        saveToLocalStorage();
        renderShoppingList();
        updateSummary();
    }
    
    
    // ============================================
    // FUNCTION: Update the summary numbers
    // ============================================
    function updateSummary() {
        const total = items.length;
        const completed = items.filter(item => item.completed).length;
        const remaining = total - completed;
        
        totalCountElement.textContent = total;
        completedCountElement.textContent = completed;
        remainingCountElement.textContent = remaining;
    }
    
    
    // ============================================
    // FUNCTION: Save data to localStorage
    // ============================================
    function saveToLocalStorage() {
        localStorage.setItem('shoppingList', JSON.stringify(items));
    }
    
    
    // ============================================
    // FUNCTION: Protect against XSS attacks
    // ============================================
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
});