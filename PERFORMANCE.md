# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries

- **Commit duration**: 3.2 s
- **Render duration**: 411 ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/baseline/sort.png)
### Interaction B: Search countries

- **Commit duration**: 2.3 s
- **Render duration**: 26.9ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/baseline/search.png)
### Interaction C: Change year

- **Commit duration**: 3.3s
- **Render duration**: 448 ms
- **Screenshot**:
- 
![alt text](./performance-starter/screenshots/baseline/change_year.png)
### Interaction D: Toggle column

- **Commit duration**: 3.5 s
- **Render duration**: 411ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/baseline/toggle.png)

## 2. After Optimization
### Interaction A: Sort countries

- **Commit duration**: 3.6 s
- **Render duration**: 482 ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/optimization/sort.png)
### Interaction B: Search countries

- **Commit duration**: 1.9 s
- **Render duration**: 24.1ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/optimization/search.png)
### Interaction C: Change year

- **Commit duration**: 3.4s
- **Render duration**: 513 ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/optimization/change_year.png)
### Interaction D: Toggle column

- **Commit duration**: 1.2 s
- **Render duration**: 21.3ms
- **Screenshot**:
  
![alt text](./performance-starter/screenshots/optimization/toggle.png)

## 3. Performance Comparison
Search Countries
Commit duration improved from 2.3 s to 1.9 s (17.4% faster).
Render duration improved from 26.9 ms to 24.1 ms (10.4% faster).
Toggle Column
Commit duration improved from 3.5 s to 1.2 s (65.7% faster).
Render duration improved from 411 ms to 21.3 ms (94.8% faster).
### Conclusion
The optimizations were highly effective for interactions related to UI updates and filtering, especially the Toggle Column action, which showed dramatic improvements in both commit and render durations.
However, sorting and year-selection interactions became slightly slower after the changes. 
