using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace StartStopAku.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddNavLinkCategoryMode : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "CategoryMode",
                table: "NavLinks",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CategoryMode",
                table: "NavLinks");
        }
    }
}
