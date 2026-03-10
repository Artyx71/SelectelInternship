import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MENU_DATA, MenuSection } from '../data';

@Component({
  selector: 'app-menu',
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit {
  sections: MenuSection[] = [];
  selectedSection: MenuSection | null = null;

  ngOnInit() {
    this.sections = JSON.parse(JSON.stringify(MENU_DATA));
    if (this.sections.length > 0) {
      this.selectedSection = this.sections[0];
    }
  }

  selectSection(section: MenuSection) {
    this.selectedSection = section;
  }

  get selectedCount(): number {
    if (!this.selectedSection) {
      return 0;
    }
    return this.selectedSection.items.filter(item => item.selected).length;
  }

  get totalValue(): number {
    if (!this.selectedSection) {
      return 0;
    }
    return this.selectedSection.items
      .filter(item => item.selected)
      .reduce((sum, item) => sum + item.value, 0);
  }
}
