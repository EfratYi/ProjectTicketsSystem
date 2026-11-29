using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TicketsServer.Migrations
{
    /// <inheritdoc />
    public partial class InsertSampleData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("""
            IF NOT EXISTS (SELECT 1 FROM Tickets)
            BEGIN
            INSERT INTO Tickets
                (Title, ProblemDescription, Priority, Status, CreatedAt)
            VALUES
                (N'בעיית התחברות', N'לא ניתן להתחבר למערכת', 1, 0, GETDATE()),
                (N'תקלה בשליחת מייל', N'הודעות אינן נשלחות', 2, 1, GETDATE()),
                (N'עדכון פרטי משתמש', N'בקשה לעדכון פרטים', 0, 2, GETDATE()),
                (N'תקלה בהדפסה', N'המדפסת אינה מגיבה', 2, 0, GETDATE()),
                (N'איפוס סיסמה', N'בקשה לאיפוס סיסמה', 0, 1, GETDATE()),
                (N'שגיאת שרת', N'השרת אינו מגיב', 1, 1, GETDATE()),
                (N'בעיית הרשאות', N'אין גישה למסמכים', 1, 2, GETDATE()),
                (N'עדכון תוכנה', N'בקשה לעדכון גרסה', 0, 0, GETDATE()),
                (N'תקלה בחיפוש', N'לא מוצגות תוצאות חיפוש', 2, 2, GETDATE());
            END;
            """);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
