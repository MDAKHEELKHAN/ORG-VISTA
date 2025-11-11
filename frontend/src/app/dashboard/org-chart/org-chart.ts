// import { Component, ElementRef, OnInit, ViewChild, Input } from '@angular/core';
// import * as go from 'gojs';
// import { CommonModule } from '@angular/common';  
// import { FormsModule } from '@angular/forms';    

// import { EmployeeService } from '../../services/employee.service';
// import { HttpClient } from '@angular/common/http';

// @Component({
//   selector: 'app-org-chart',
//     standalone: true,                    
//   imports: [CommonModule, FormsModule],
//   templateUrl: './org-chart.html',
//   styleUrls: ['./org-chart.css']
// })
// export class OrgChartComponent implements OnInit {
//   @ViewChild('orgChartDiv', { static: true }) chartContainer!: ElementRef;
//   @Input() mode: string = '';   // 👈 add this line

//   diagram!: go.Diagram;
//   employees: any[] = [];
//   userRole: string = '';
//   userName: string = '';


//   constructor(private employeeService: EmployeeService, private http: HttpClient) {}

//   // ngOnInit() {
//   //   this.userRole = localStorage.getItem('role') || 'Employee';
//   //   this.userName = localStorage.getItem('name') || 'User';

//   //   this.loadEmployees();
//   // }

//   //ngOnInit() {
// //   // 👇 Instead of reading from localStorage, call backend
// //   this.http.get('http://localhost:3000/auth/me', { withCredentials: true }).subscribe({
// //     next: (user: any) => {
// //       this.userRole = user.role;
// //       this.userName = user.name;
// //       this.loadEmployees();
// //     },
// //     error: () => {
// //       console.warn('Session expired or unauthorized');
// //       window.location.href = '/login';
// //     }
// //   });
// // }

// ngOnInit() {
//   // TEMP MODE (no login)
//   const path = window.location.pathname;

//   if (path.includes('admin')) {
//     this.userRole = 'Admin';
//     this.userName = 'Demo Admin';
//   } else if (path.includes('hr')) {
//     this.userRole = 'HR';
//     this.userName = 'Demo HR';
//   } else if (path.includes('employee')) {
//     this.userRole = 'Employee';
//     this.userName = 'Demo Employee';
//   } else {
//     this.userRole = 'Employee';
//     this.userName = 'Guest User';
//   }

//   // Now load employees
//   this.loadEmployees();
// }




//   // private loadEmployees() {
//   //   this.employeeService.getEmployees().subscribe({
//   //     next: (employees) => {
//   //       // normalize to gojs model fields: key + parent
//   //       this.employees = employees.map((emp: any) => ({
//   //         key: emp._id,
//   //         name: emp.name,
//   //         role: emp.role,
//   //         parent: emp.managerId || null
//   //       }));
//   //       this.initDiagram(this.employees);
//   //     },
//   //     error: (err) => console.error('Failed to load employees:', err)
//   //   });
//   // }

// private loadEmployees() {
//   this.employeeService.getEmployees().subscribe({
//     next: (employees) => {
//       console.log('Raw employees from backend:', employees);

//       // Fully normalize employee data for GoJS
//       this.employees = employees.map((emp: any) => {
//         let parentId: string | null = null;

//         if (emp.managerId) {
//           if (typeof emp.managerId === 'object') {
//             // if populated object, extract _id
//             parentId = emp.managerId._id ? String(emp.managerId._id) : null;
//           } else if (typeof emp.managerId === 'string') {
//             // if only string id
//             parentId = emp.managerId;
//           }
//         }

//         return {
//           key: String(emp._id),
//           name: emp.name,
//           role: emp.role,
//           parent: parentId ?? undefined, // ensure undefined instead of object/null
//         };
//       });

//       console.log('✅ Normalized employees for GoJS:', this.employees);

//       // 🔍 Sanity check: verify no object parent left
//       this.employees.forEach((e: any) => {
//         if (typeof e.parent !== 'string' && e.parent !== undefined) {
//           console.warn('⚠ Invalid parent found:', e);
//         }
//       });

//       // Now draw chart
//       this.initDiagram(this.employees);
//     },
//     error: (err) => {
//       console.error('Failed to load employees:', err);
//     }
//   });
// }





//   private initDiagram(data: any[]) {
//     const $ = go.GraphObject.make;

//     // destroy previous diagram if exists
//     if (this.diagram && this.diagram.div) {
//       try { this.diagram.div = null; } catch {}
//     }

//     this.diagram = $(go.Diagram, this.chartContainer.nativeElement, {
//       initialAutoScale: go.Diagram.UniformToFill,
//       'undoManager.isEnabled': true,
//       'toolManager.mouseWheelBehavior': go.ToolManager.WheelZoom,
      
//       layout: $(go.TreeLayout, { angle: 90, layerSpacing: 60, nodeSpacing: 30 }),
//       allowMove: this.userRole === 'Admin',
//       allowDrop: this.userRole === 'Admin',
//       allowDelete: this.userRole === 'Admin',
//       allowInsert: this.userRole === 'Admin',
//       mouseDrop: (e) => { /* no-op to avoid default */ },
//       'draggingTool.isEnabled': true,
// 'draggingTool.dragsTree': true,

//     });

//     // Node template
//     this.diagram.nodeTemplate =
//       $(go.Node, 'Auto',
//         { selectionAdorned: true },
//         $(go.Shape, 'RoundedRectangle',
//           {
//             strokeWidth: 0,
//             portId: '',
//             fromLinkable: false,
//             toLinkable: false
//           },
//           new go.Binding('fill', 'role', (r: string) => {
//             if (r === 'Admin') return '#5dade2';
//             if (r === 'HR') return '#58d68d';
//             return '#f9e79f';
//           })
//         ),
//         $(go.Panel, 'Horizontal',
//           { margin: 8, alignment: go.Spot.Center },
//           $(go.Picture,
//             {
//               desiredSize: new go.Size(40, 40),
//               margin: 6,
//               background: 'white'
//             },
//             new go.Binding('source', 'role', (r: string) => {
//               if (r === 'Admin') return 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
//               if (r === 'HR') return 'https://cdn-icons-png.flaticon.com/512/1995/1995574.png';
//               return 'https://cdn-icons-png.flaticon.com/512/2922/2922561.png'; 
//             })
//           ),
//           $(go.Panel, 'Table',
//             $(go.TextBlock, { row: 0, font: 'bold 14px Poppins', stroke: '#08304b' },
//               new go.Binding('text', 'name')),
//             $(go.TextBlock, { row: 1, font: '12px Poppins', stroke: '#37505e' },
//               new go.Binding('text', 'role'))
//           )
//         )
//       );

//     // Link template
//     this.diagram.linkTemplate =
//       $(go.Link,
//         { routing: go.Link.Orthogonal, corner: 6, curve: go.Link.JumpOver },
//         $(go.Shape, { strokeWidth: 2, stroke: '#9aa0b1' }),
//         $(go.Shape, { toArrow: 'Standard', fill: '#9aa0b1', stroke: '#9aa0b1' })
//       );

//     // Context menu (3-dot equivalent) for Admin: Edit / Add / Remove
//     if (this.userRole === 'Admin') {
//       this.diagram.nodeTemplate.contextMenu =
//         $(go.Adornment, 'Vertical',
//           $('ContextMenuButton',
//             $(go.TextBlock, 'Edit'),
//             {
//               click: (e, obj) => {
//                 const part = (obj.part as any).adornedPart || obj.part;
//                 if (!part || !part.data) return;
//                 const emp = this.employees.find((x: any) => x.key === part.data.key);
//                 if (emp) this.openEditSidebar(emp);
//               }
//             }
//           ),
//           $('ContextMenuButton',
//             $(go.TextBlock, 'Add'),
//             {
//               click: (e, obj) => {
//                 const part = (obj.part as any).adornedPart || obj.part;
//                 if (!part || !part.data) return;
//                 const managerId = part.data.key;
//                 const managerName = part.data.name;
//                 this.openAddSidebar(managerId, managerName);
//               }
//             }
//           ),
//           $('ContextMenuButton',
//             $(go.TextBlock, 'Remove'),
//             {
//               click: (e, obj) => {
//                 const part = (obj.part as any).adornedPart || obj.part;
//                 if (!part || !part.data) return;
//                 const nodeKey = part.data.key;
//                 const emp = this.employees.find((x: any) => x.key === nodeKey);
//                 if (!emp) return;
//                 const confirmed = confirm(`Delete ${emp.name}?`);
//                 if (!confirmed) return;
//                 this.http.delete(`http://localhost:3000/employees/${nodeKey}`).subscribe({
//                   next: () => {
//                     this.diagram.model.removeNodeData(part.data);
//                     setTimeout(() => this.loadEmployees(), 300);
//                   },
//                   error: (err) => console.error('Error deleting:', err)
//                 });
//               }
//             }
//           )
//         );
//     }

//     // Load model
//     this.diagram.model = new go.TreeModel(data);

//     // ✅ FIXED DRAG-DROP SECTION (fully working like code-2)
//     if (this.userRole === 'Admin') {
//       this.diagram.addDiagramListener('SelectionMoved', (ev) => {
//         ev.subject.each((part: go.Part) => {
//           if (!(part instanceof go.Node)) return;
//           const movedNode = part as go.Node;

//           // get the bounding box of the moved node
//           const dropBounds = movedNode.actualBounds;
//           const overlaps: go.Part[] = [];

//           // find if it overlaps with any other node (potential new manager)
//         this.diagram.findObjectsIn(
//   dropBounds,
//   (obj) => {
//     const p = obj.part;
//     if (p && p instanceof go.Node && p !== movedNode) overlaps.push(p);
//     return obj;
//   },
//   () => true // ✅ pass a predicate function instead of boolean
// );



//           if (overlaps.length > 0) {
//             const target = overlaps[0] as go.Node;
//             const newParentId = target.data.key;
//             const movedId = movedNode.data.key;

//             if (newParentId && movedId && newParentId !== movedId) {
//               this.http.patch(`http://localhost:3000/employees/${movedId}/manager/${newParentId}`, {}).subscribe({
//                 next: () => {
//                   try {
//                     (this.diagram.model as go.TreeModel).setParentKeyForNodeData(movedNode.data, newParentId);
//                   } catch {
//                     (movedNode.data as any).parent = newParentId;
//                     this.diagram.model.updateTargetBindings(movedNode.data);
//                   }
//                   this.diagram.layoutDiagram(true);
//                 },
//                 error: (err) => {
//                   console.error('Failed to update hierarchy:', err);
//                   setTimeout(() => this.loadEmployees(), 300);
//                 }
//               });
//             }
//           }
//         });
//       });
//     }

//     // Click to open sidebar
//     this.diagram.addDiagramListener('ObjectSingleClicked', (e) => {
//       const part = e.subject.part;
//       if (!part || !(part instanceof go.Node)) return;
//       const key = part.data.key;
//       const emp = this.employees.find(x => x.key === key);
//       if (emp) {
//         const parent = this.employees.find((x: any) => x.key === emp.parent);
//         (emp as any).parentName = parent ? parent.name : 'No Head';
//         this.openSidebar(emp);
//       }
//     });

//     // zoom to fit on load
//     setTimeout(() => { try { this.diagram.commandHandler.zoomToFit(); } catch {} }, 50);
//   }

//   openSidebar(nodeData: any) {
//     document.querySelectorAll('.sidebar-panel').forEach(el => el.remove());
//     const sidebar = document.createElement('div');
//     sidebar.classList.add('sidebar-panel');
//     sidebar.innerHTML = `
//       <div class="sidebar-header">
//         <h2>${nodeData.name}</h2>
//         <p><strong>Role:</strong> ${nodeData.role}</p>
//         <p><strong>Parent:</strong> ${nodeData.parentName || 'No Head'}</p>
//         <button id="closeSidebarBtn" class="btn-cancel">Close</button>
//       </div>
//     `;
//     document.body.appendChild(sidebar);
//     sidebar.querySelector('#closeSidebarBtn')?.addEventListener('click', () => sidebar.remove());
//   }

//   // openAddSidebar(managerId: string | null, managerName: string) {
//   //   const existing = document.querySelector('.sidebar-panel');
//   //   if (existing) existing.remove();
//   //   const sidebar = document.createElement('div');
//   //   sidebar.classList.add('sidebar-panel', 'add');
//   //   sidebar.innerHTML = `
//   //     <div class="sidebar-header">
//   //       <h2>Add Employee under ${managerName || 'Manager'}</h2>
//   //       <label>Name:</label>
//   //       <input type="text" id="newName" class="sidebar-input" placeholder="Enter name"/>
//   //       <label>Email:</label>
//   //       <input type="email" id="newEmail" class="sidebar-input" placeholder="Enter email"/>
//   //       <label>Role:</label>
//   //       <select id="newRole" class="sidebar-input">
//   //         <option value="Employee">Employee</option>
//   //         <option value="HR">HR</option>
//   //         <option value="Admin">Admin</option>
//   //       </select>
//   //       <div class="sidebar-actions">
//   //         <button id="addEmpBtn" class="btn-save">Add</button>
//   //         <button id="cancelBtn" class="btn-cancel">Cancel</button>
//   //       </div>
//   //     </div>
//   //   `;
//   //   document.body.appendChild(sidebar);
//   //   document.getElementById('cancelBtn')?.addEventListener('click', () => sidebar.remove());
//   //   document.getElementById('addEmpBtn')?.addEventListener('click', () => {
//   //     const name = (document.getElementById('newName') as HTMLInputElement).value.trim();
//   //     const email = (document.getElementById('newEmail') as HTMLInputElement).value.trim();
//   //     const role = (document.getElementById('newRole') as HTMLSelectElement).value;
//   //     if (!name || !email) { alert('Please fill all fields'); return; }
//   //     const newEmployee = { name, email, role, password: '123', managerId: managerId || null };
//   //     this.http.post('http://localhost:3000/employees', newEmployee).subscribe({
//   //       next: () => {
//   //         sidebar.remove();
//   //         setTimeout(() => this.loadEmployees(), 400);
//   //       },
//   //       error: (err) => console.error('Error posting:', err)
//   //     });
//   //   });
//   // }

//   openAddSidebar(managerId: string | null, managerName: string) {
//   const existing = document.querySelector('.sidebar-panel');
//   if (existing) existing.remove();

//   const sidebar = document.createElement('div');
//   sidebar.classList.add('sidebar-panel', 'add');

//   sidebar.innerHTML = `
//     <div class="sidebar-header">
//       <h2>Add Employee under ${managerName || 'Manager'}</h2>
//       <label>Name:</label>
//       <input type="text" id="newName" class="sidebar-input" placeholder="Enter name"/>

//       <label>Email:</label>
//       <input type="email" id="newEmail" class="sidebar-input" placeholder="Enter email"/>

//       <label>Role:</label>
//       <input type="text" id="newRole" class="sidebar-input" placeholder="Enter role "/>

//       <div class="sidebar-actions">
//         <button id="addEmpBtn" class="btn-save">Add</button>
//         <button id="cancelBtn" class="btn-cancel">Cancel</button>
//       </div>
//     </div>
//   `;

//   document.body.appendChild(sidebar);

//   document.getElementById('cancelBtn')?.addEventListener('click', () => sidebar.remove());

//   document.getElementById('addEmpBtn')?.addEventListener('click', () => {
//     const name = (document.getElementById('newName') as HTMLInputElement).value.trim();
//     const email = (document.getElementById('newEmail') as HTMLInputElement).value.trim();
//     const role = (document.getElementById('newRole') as HTMLInputElement).value.trim();

//     if (!name || !email || !role) {
//       alert('Please fill all fields');
//       return;
//     }

//     const newEmployee = { name, email, role, password: '123', managerId: managerId || null };

//     this.http.post('http://localhost:3000/employees', newEmployee).subscribe({
//       next: () => {
//         sidebar.remove();
//         setTimeout(() => this.loadEmployees(), 400);
//       },
//       error: (err) => console.error('Error posting:', err)
//     });
//   });
// }


//   openEditSidebar(emp: any) {
//     const existing = document.querySelector('.sidebar-panel');
//     if (existing) existing.remove();
//     const sidebar = document.createElement('div');
//     sidebar.classList.add('sidebar-panel', 'edit');
//     sidebar.innerHTML = `
//       <div class="sidebar-header">
//         <h2>Edit ${emp.name}</h2>
//         <label>Name:</label>
//         <input type="text" id="editName" class="sidebar-input" value="${emp.name}"/>
//         <label>Role:</label>
//         <select id="editRole" class="sidebar-input">
//           <option value="Employee" ${emp.role === 'Employee' ? 'selected' : ''}>Employee</option>
//           <option value="HR" ${emp.role === 'HR' ? 'selected' : ''}>HR</option>
//           <option value="Admin" ${emp.role === 'Admin' ? 'selected' : ''}>Admin</option>
//         </select>
//         <div class="sidebar-actions">
//           <button id="saveEditBtn" class="btn-save">Save</button>
//           <button id="cancelEditBtn" class="btn-cancel">Cancel</button>
//         </div>
//       </div>
//     `;
//     document.body.appendChild(sidebar);
//     document.getElementById('cancelEditBtn')?.addEventListener('click', () => sidebar.remove());
//     document.getElementById('saveEditBtn')?.addEventListener('click', () => {
//       const newName = (document.getElementById('editName') as HTMLInputElement).value.trim();
//       const newRole = (document.getElementById('editRole') as HTMLSelectElement).value;
//       if (!newName) { alert('Name required'); return; }
//       this.http.patch(`http://localhost:3000/employees/${emp.key}`, { name: newName, role: newRole }).subscribe({
//         next: () => {
//           sidebar.remove();
//           setTimeout(() => this.loadEmployees(), 400);
//         },
//         error: (err) => console.error('Error updating:', err)
//       });
//     });
//   }
//     zoomIn() {
//     if (this.diagram) {
//       this.diagram.commandHandler.increaseZoom();
//     }
//   }

//   zoomOut() {
//     if (this.diagram) {
//       this.diagram.commandHandler.decreaseZoom();
//     }
//   }

//   searchTerm: string = '';
// filterRole: string = '';

// applyFilters() {
//   const filtered = this.employees.filter(emp => {
//     const matchesName = emp.name.toLowerCase().includes(this.searchTerm.toLowerCase());
//     const matchesRole = this.filterRole ? emp.role === this.filterRole : true;
//     return matchesName && matchesRole;
//   });
//   this.initDiagram(filtered);
// }

// resetFilters() {
//   this.searchTerm = '';
//   this.filterRole = '';
//   this.initDiagram(this.employees);
// }

// // ✅ Download chart as PDF (for HR)
// downloadChartAsPDF() {
//   const pdfData = this.diagram.makeImageData({
//     scale: 1,
//     background: '#ffffff'
//   });

//   // Convert image to PDF using browser’s print trick
//   const w = window.open('');
//   if (w) {
//     w.document.write(`
//       <html>
//       <head>
//         <title>Org Chart</title>
//         <style>
//           body { margin: 0; display: flex; justify-content: center; align-items: center; }
//           img { width: 100%; }
//         </style>
//       </head>
//       <body>
//         <img src="${pdfData}" />
//         <script>
//           setTimeout(() => { window.print(); window.close(); }, 400);
//         </script>
//       </body>
//       </html>
//     `);
//     w.document.close();
//   } else {
//     alert('Popup blocked — please allow popups to download the PDF.');
//   }
// }


// // logout() {
// //   localStorage.clear();
// //   window.location.href = '/login';  // or your actual login route
// // }


// logout() {
//   this.http.post('http://localhost:3000/auth/logout', {}, { withCredentials: true }).subscribe({
//     next: () => {
//       window.location.href = '/login';
//     },
//     error: () => {
//       window.location.href = '/login';
//     }
//   });
// }





// }






import { Component, ElementRef, OnInit, ViewChild, Input } from '@angular/core';
import * as go from 'gojs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-org-chart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './org-chart.html',
  styleUrls: ['./org-chart.css']
})
export class OrgChartComponent implements OnInit {
  @ViewChild('orgChartDiv', { static: true }) chartContainer!: ElementRef;
  @Input() mode: string = '';

  diagram!: go.Diagram;
  employees: any[] = [];
  userRole: string = '';
  userName: string = '';
   enableDragDrop: boolean = true;

  searchTerm: string = '';
  filterRole: string = '';

  constructor(private employeeService: EmployeeService, private http: HttpClient) {}

  ngOnInit() {
    const path = window.location.pathname;
    if (path.includes('admin')) {
      this.userRole = localStorage.getItem('role') || 'Employee';
  this.userName = localStorage.getItem('name') || 'User';
    } else if (path.includes('hr')) {
      this.userRole = localStorage.getItem('role') || 'Employee';
  this.userName = localStorage.getItem('name') || 'User';
    } else {
       this.userRole = localStorage.getItem('role') || 'Employee';
  this.userName = localStorage.getItem('name') || 'User';
    }
    this.loadEmployees();
  }

  private loadEmployees() {
    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        this.employees = employees.map((emp: any) => ({
          key: emp._id,
          name: emp.name,
          role: emp.role,
          parent: emp.managerId ? (typeof emp.managerId === 'object' ? emp.managerId._id : emp.managerId) : undefined
        }));
        this.initDiagram(this.employees);
      },
      error: (err) => console.error('Failed to load employees:', err)
    });
  }

  private initDiagram(data: any[]) {
    const $ = go.GraphObject.make;

    if (this.diagram && this.diagram.div) {
      try { this.diagram.div = null; } catch {}
    }

    this.diagram = $(go.Diagram, this.chartContainer.nativeElement, {
      initialAutoScale: go.Diagram.UniformToFill,
      'undoManager.isEnabled': true,
      'toolManager.mouseWheelBehavior': go.ToolManager.WheelZoom,
      layout: $(go.TreeLayout, { angle: 90, layerSpacing: 60, nodeSpacing: 30 }),
     allowMove: this.enableDragDrop,
allowDrop: this.enableDragDrop,
allowDelete: this.enableDragDrop,
allowInsert: this.enableDragDrop,

    });

    // Node template
    this.diagram.nodeTemplate = $(
      go.Node, 'Auto',
      $(go.Shape, 'RoundedRectangle',
        { strokeWidth: 0 },
        new go.Binding('fill', 'role', (r) => {
          if (r === 'Admin') return '#5dade2';
          if (r === 'HR') return '#58d68d';
          return '#f9e79f';
        })
      ),
      $(go.Panel, 'Horizontal',
        { margin: 8 },
        $(go.Picture,
          { desiredSize: new go.Size(40, 40), margin: 6 },
          new go.Binding('source', 'role', (r) => {
            if (r === 'Admin') return 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
            if (r === 'HR') return 'https://cdn-icons-png.flaticon.com/512/1995/1995574.png';
            return 'https://cdn-icons-png.flaticon.com/512/2922/2922561.png';
          })
        ),
        $(go.Panel, 'Table',
          $(go.TextBlock, { row: 0, font: 'bold 14px Poppins', stroke: '#08304b' },
            new go.Binding('text', 'name')),
          $(go.TextBlock, { row: 1, font: '12px Poppins', stroke: '#37505e' },
            new go.Binding('text', 'role'))
        )
      )
      
    )
    
    ;
    

    // Link template
    this.diagram.linkTemplate = $(
      go.Link,
      { routing: go.Link.Orthogonal, corner: 6 },
      $(go.Shape, { strokeWidth: 2, stroke: '#9aa0b1' }),
      $(go.Shape, { toArrow: 'Standard', fill: '#9aa0b1', stroke: '#9aa0b1' })
    );

    // Context menu for Admin
    if (this.userRole === 'Admin') {
      this.diagram.nodeTemplate.contextMenu = $(
        go.Adornment, 'Vertical',
        $('ContextMenuButton',
          $(go.TextBlock, 'Edit'),
          {
            click: (e, obj) => {
              const part = (obj.part as any).adornedPart;
              const emp = this.employees.find(x => x.key === part.data.key);
              if (emp) this.openEditSidebar(emp);
            }
          }),
        $('ContextMenuButton',
          $(go.TextBlock, 'Add'),
          {
            click: (e, obj) => {
              const part = (obj.part as any).adornedPart;
              this.openAddSidebar(part.data.key, part.data.name);
            }
          }),
        $('ContextMenuButton',
          $(go.TextBlock, 'Remove'),
          {
            click: (e, obj) => {
              const part = (obj.part as any).adornedPart;
              const emp = this.employees.find(x => x.key === part.data.key);
              if (!emp) return;
              if (!confirm(`Delete ${emp.name}?`)) return;
              this.http.delete(`http://localhost:3000/employees/${emp.key}`).subscribe({
                next: () => {
                  this.diagram.model.removeNodeData(part.data);
                  setTimeout(() => this.loadEmployees(), 300);
                },
                error: (err) => console.error('Error deleting:', err)
              });
            }
          })
      );
    }

    // Assign model
    this.diagram.model = new go.TreeModel(data);

    // Click → sidebar
    this.diagram.addDiagramListener('ObjectSingleClicked', (e) => {
      const part = e.subject.part;
      if (part instanceof go.Node) {
        const emp = this.employees.find(x => x.key === part.data.key);
        if (emp) {
          const parent = this.employees.find(p => p.key === emp.parent);
          (emp as any).parentName = parent ? parent.name : 'No Head';
          this.openSidebar(emp);
        }
      }
    });

    // ✅ Admin drag-drop hierarchy update
    if (this.enableDragDrop) {
      this.diagram.addDiagramListener('SelectionMoved', (ev) => {
        ev.subject.each((part: go.Part) => {
          if (!(part instanceof go.Node)) return;
          const movedNode = part as go.Node;
          const overlaps: go.Part[] = [];
          const dropBounds = movedNode.actualBounds;
          this.diagram.findObjectsIn(dropBounds, (obj) => {
            const p = obj.part;
            if (p && p instanceof go.Node && p !== movedNode) overlaps.push(p);
            return obj;
          }, () => true);
          if (overlaps.length > 0) {
            const target = overlaps[0] as go.Node;
            const newParentId = target.data.key;
            const movedId = movedNode.data.key;
            if (newParentId && newParentId !== movedId) {
              this.http.patch(`http://localhost:3000/employees/${movedId}/manager/${newParentId}`, {}).subscribe({
                next: () => {
                  (this.diagram.model as go.TreeModel).setParentKeyForNodeData(movedNode.data, newParentId);
                  this.diagram.layoutDiagram(true);
                },
                error: () => setTimeout(() => this.loadEmployees(), 400)
              });
            }
          }
        });
      });
    }

    // Zoom to fit
    setTimeout(() => { this.diagram.commandHandler.zoomToFit(); }, 80);
  }

  // Sidebar → view details
  openSidebar(emp: any) {
    document.querySelectorAll('.sidebar-panel').forEach(e => e.remove());
    const div = document.createElement('div');
    div.classList.add('sidebar-panel');
    div.innerHTML = `
      <div class="sidebar-header">
        <h2>${emp.name}</h2>
        <p><strong>Role:</strong> ${emp.role}</p>
        <p><strong>Parent:</strong> ${emp.parentName || 'No Head'}</p>
        <button id="closeSidebar" class="btn-cancel">Close</button>
      </div>`;
    document.body.appendChild(div);
    document.getElementById('closeSidebar')?.addEventListener('click', () => div.remove());
  }

  // Sidebar → add employee
  // openAddSidebar(managerId: string | null, managerName: string) {
  //   const exist = document.querySelector('.sidebar-panel');
  //   if (exist) exist.remove();
  //   const div = document.createElement('div');
  //   div.classList.add('sidebar-panel', 'add');
  //   div.innerHTML = `
  //     <div class="sidebar-header">
  //       <h2>Add under ${managerName}</h2>
  //       <input type="text" id="newName" placeholder="Name" class="sidebar-input"/>
  //       <input type="email" id="newEmail" placeholder="Email" class="sidebar-input"/>
  //       <input type="text" id="newRole" placeholder="Role" class="sidebar-input"/>
  //       <button id="addBtn" class="btn-save">Add</button>
  //       <button id="cancelBtn" class="btn-cancel">Cancel</button>
  //     </div>`;
  //   document.body.appendChild(div);

  //   document.getElementById('cancelBtn')?.addEventListener('click', () => div.remove());
  //   document.getElementById('addBtn')?.addEventListener('click', () => {
  //     const name = (document.getElementById('newName') as HTMLInputElement).value.trim();
  //     const email = (document.getElementById('newEmail') as HTMLInputElement).value.trim();
  //     const role = (document.getElementById('newRole') as HTMLInputElement).value.trim();
  //     if (!name || !email || !role) return alert('Please fill all fields');
  //     this.http.post('http://localhost:3000/employees', { name, email, role, password: '123', managerId }).subscribe({
  //       next: () => { div.remove(); setTimeout(() => this.loadEmployees(), 300); },
  //       error: (err) => console.error('Error:', err)
  //     });
  //   });
  // }

    // Sidebar → add employee (with better validation)

    // Sidebar → add employee (with email validation but free text for role)
openAddSidebar(managerId: string | null, managerName: string) {
  const exist = document.querySelector('.sidebar-panel');
  if (exist) exist.remove();
  const div = document.createElement('div');
  div.classList.add('sidebar-panel', 'add');
  div.innerHTML = `
    <div class="sidebar-header">
      <h2>Add under ${managerName}</h2>
      <label>Name:</label>
      <input type="text" id="newName" placeholder="Enter full name" class="sidebar-input" required/>
      
      <label>Email:</label>
      <input type="email" id="newEmail" placeholder="example@company.com" class="sidebar-input" required/>
      <div id="emailError" style="color: red; font-size: 12px; display: none; margin-bottom: 10px;">
        Please enter a valid email address (e.g., name@company.com)
      </div>
      
      <label>Role:</label>
      <input type="text" id="newRole" placeholder="Enter role (e.g., Developer, Manager, etc.)" class="sidebar-input" required/>
      
      <div class="sidebar-actions">
        <button id="addBtn" class="btn-save">Add Employee</button>
        <button id="cancelBtn" class="btn-cancel">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(div);

  // Real-time email validation
  const emailInput = document.getElementById('newEmail') as HTMLInputElement;
  const emailError = document.getElementById('emailError') as HTMLElement;
  
  emailInput.addEventListener('input', () => {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && !emailRegex.test(email)) {
      emailError.style.display = 'block';
    } else {
      emailError.style.display = 'none';
    }
  });

  document.getElementById('cancelBtn')?.addEventListener('click', () => div.remove());
  document.getElementById('addBtn')?.addEventListener('click', () => {
    const name = (document.getElementById('newName') as HTMLInputElement).value.trim();
    const email = (document.getElementById('newEmail') as HTMLInputElement).value.trim();
    const role = (document.getElementById('newRole') as HTMLInputElement).value.trim();
    
    // Validation
    if (!name || !email || !role) {
      alert('Please fill all fields');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailError.style.display = 'block';
      alert('Please enter a valid email address (e.g., name@company.com)');
      return;
    }
    
    this.http.post('http://localhost:3000/employees', { 
      name, email, role, password: '123', managerId 
    }).subscribe({
      next: () => { 
        div.remove(); 
        setTimeout(() => this.loadEmployees(), 300); 
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error adding employee: ' + (err.error?.message || 'Unknown error'));
      }
    });
  });
}
    


  // Sidebar → edit employee
  openEditSidebar(emp: any) {
    const exist = document.querySelector('.sidebar-panel');
    if (exist) exist.remove();
    const div = document.createElement('div');
    div.classList.add('sidebar-panel', 'edit');
    div.innerHTML = `
      <div class="sidebar-header">
        <h2>Edit ${emp.name}</h2>
        <input type="text" id="editName" class="sidebar-input" value="${emp.name}"/>
        <select id="editRole" class="sidebar-input">
          <option value="Employee" ${emp.role === 'Employee' ? 'selected' : ''}>Employee</option>
          <option value="HR" ${emp.role === 'HR' ? 'selected' : ''}>HR</option>
          <option value="Admin" ${emp.role === 'Admin' ? 'selected' : ''}>Admin</option>
        </select>
        <button id="saveEditBtn" class="btn-save">Save</button>
        <button id="cancelEditBtn" class="btn-cancel">Cancel</button>
      </div>`;
    document.body.appendChild(div);
    document.getElementById('cancelEditBtn')?.addEventListener('click', () => div.remove());
    document.getElementById('saveEditBtn')?.addEventListener('click', () => {
      const newName = (document.getElementById('editName') as HTMLInputElement).value.trim();
      const newRole = (document.getElementById('editRole') as HTMLSelectElement).value;
      if (!newName) return alert('Name required');
      this.http.patch(`http://localhost:3000/employees/${emp.key}`, { name: newName, role: newRole }).subscribe({
        next: () => { div.remove(); setTimeout(() => this.loadEmployees(), 300); },
        error: (err) => console.error('Error updating:', err)
      });
    });
  }

  zoomIn() { this.diagram?.commandHandler.increaseZoom(); }
  zoomOut() { this.diagram?.commandHandler.decreaseZoom(); }

  applyFilters() {
    const filtered = this.employees.filter(emp => {
      const matchesName = emp.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesRole = this.filterRole ? emp.role === this.filterRole : true;
      return matchesName && matchesRole;
    });
    this.initDiagram(filtered);
  }

  resetFilters() {
    this.searchTerm = '';
    this.filterRole = '';
    this.initDiagram(this.employees);
  }

  downloadChartAsPDF() {
    const pdfData = this.diagram.makeImageData({ scale: 1, background: '#ffffff' });
    const w = window.open('');
    if (w) {
      w.document.write(`
        <html><head><title>Org Chart</title></head>
        <body><img src="${pdfData}" style="width:100%"/></body></html>`);
      w.document.close();
      setTimeout(() => { w.print(); w.close(); }, 400);
    }
  }

  logout() {
    localStorage.clear();
    window.location.href = '/login';
  }
}


